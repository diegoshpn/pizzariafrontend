"use client"

import { use } from 'react'
import { FiRefreshCcw } from 'react-icons/fi'
import styles from './styles.module.scss'
import { OrderProps } from '@/lib/order.type'
import { ModalOrder } from '../modal'
import { OrderContext } from '@/providers/order'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

interface Props{
  orders: OrderProps[]
}

export function Orders({ orders }: Props){
  const { isOpen, onRequestOpen } = use(OrderContext)
  const router = useRouter()

  async function handleDetailOrder(orderId: string){
    await onRequestOpen(orderId)
  }

  function handleRefresh(){
    router.refresh()
    toast.success('Pedidos atualizados!')
  }

  return(
    <>
      <main className={styles.container}>

        <section className={styles.containerHeader}>
          <h1>Últimos pedidos</h1>
          <button onClick={handleRefresh}>
            <FiRefreshCcw size={24} color="#3fffa3" /> 
          </button>
        </section>

        <section className={styles.listOrders}>
          {orders.length === 0 && (
            <span className={styles.emptyList}>
              Nenhum pedido aberto...
            </span>
          )}

          {orders.map(order => (
            <button 
              key={order.id}
              className={styles.orderItem}
              onClick={ () => handleDetailOrder(order.id) }
            >
              <div className={styles.tag}></div>
              <span>Mesa {order.table}</span>
            </button>
          ))}
        </section>

      </main>

      {isOpen && (
        <ModalOrder  />
      )}
    </>
  )
}