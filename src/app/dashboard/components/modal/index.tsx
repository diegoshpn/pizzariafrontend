"use client"

import { AiOutlineClose } from 'react-icons/ai'
import styles from './styles.module.scss'
import { use } from 'react'
import { OrderContext } from '@/providers/order'
import { calculateTotalOrder } from '@/lib/helper'
import Image from 'next/image'

export function ModalOrder(){
  const { onRequestClose, order, finishOrder } = use(OrderContext)

  async function handleFinishOrder(){
    await finishOrder(order[0].orderId)
  }

  return(
    <dialog className={styles.dialogContainer}>
      <section className={styles.dialogContent}>

        <button 
          className={styles.dialogBack}
          onClick={onRequestClose}
        >
          <AiOutlineClose size={30} color='#FF3F4B' />
        </button>

        <article className={styles.container}>
          <h2>Detalhes do pedido</h2>

          <span className={styles.table}>
            <b>Mesa {order[0].order.table}</b>
          </span>

          {order[0].order?.name && (
            <span className={styles.name}>
              <b>{order[0].order.name}</b>
            </span>
          )}

          {order.map(item => (
          <section className={styles.item} key={item.id}>
            {/* <Image src={item.product.banner} alt='Foto do produto' width={120} height={120} /> */}
            <span>({item.amount}) <b>{item.product.name}</b></span>
            <span className={styles.description}>
              {item.product.description}
            </span>
            <span className={styles.price}>
              Vlr Un.: R$ {parseFloat(item.product.price).toFixed(2)} - Subtotal: R$ {(parseFloat(item.product.price) * item.amount).toFixed(2)}
            </span>
          </section>
          ))}

          <h3 className={styles.total}>Valor total: R$ {calculateTotalOrder(order)}</h3>

          <button 
            className={styles.buttonOrder}          
            onClick={handleFinishOrder}
          >
            Concluir pedido
          </button>

        </article>
      </section>
    </dialog>
  )
}