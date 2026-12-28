import { OrderView } from '@/components/order/order-view'

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ success?: string; session_id?: string }>
}) {
  const { id } = await params
  const { success, session_id: sessionId } = await searchParams
  return <OrderView id={id} success={success === '1'} sessionId={sessionId} />
}
