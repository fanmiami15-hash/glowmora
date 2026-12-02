import { OrderView } from '@/components/order/order-view'

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ success?: string }>
}) {
  const { id } = await params
  const { success } = await searchParams
  return <OrderView id={id} success={success === '1'} />
}
