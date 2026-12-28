-- Stripe Checkout + Supabase order persistence for Glowmora.
-- Run once in Supabase SQL Editor before enabling the webhook.

alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders
  add constraint orders_status_check
  check (status in ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'));

alter table public.orders
  add column if not exists checkout_session_id text unique,
  add column if not exists guest_access_token text,
  add column if not exists currency text not null default 'eur';

create index if not exists orders_checkout_session_id_idx
  on public.orders(checkout_session_id);

-- Called only by the server with the Supabase service-role key after Stripe confirms payment.
-- The row lock + idempotent status check prevent duplicate stock deductions on webhook retries.
create or replace function public.complete_paid_order(
  p_order_id uuid,
  p_session_id text,
  p_payment_intent text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  order_row public.orders%rowtype;
  item_row record;
begin
  select * into order_row
  from public.orders
  where id = p_order_id and checkout_session_id = p_session_id
  for update;

  if not found then
    raise exception 'Order or Checkout Session not found';
  end if;

  if order_row.status = 'paid' or order_row.status in ('processing', 'shipped', 'delivered') then
    return;
  end if;

  if order_row.status <> 'pending' then
    raise exception 'Order is not payable';
  end if;

  for item_row in
    select product_id, quantity
    from public.order_items
    where order_id = p_order_id
  loop
    update public.products
    set stock = stock - item_row.quantity
    where id = item_row.product_id and stock >= item_row.quantity;

    if not found then
      raise exception 'Insufficient stock for product %', item_row.product_id;
    end if;
  end loop;

  update public.orders
  set status = 'paid',
      payment_summary = jsonb_build_object(
        'provider', 'stripe',
        'payment_intent', p_payment_intent,
        'checkout_session_id', p_session_id
      )
  where id = p_order_id;
end;
$$;

revoke all on function public.complete_paid_order(uuid, text, text) from public, anon, authenticated;
grant execute on function public.complete_paid_order(uuid, text, text) to service_role;
