import React from 'react'
import './OrderSuccess.css'

const OrderSuccess = () => {
  return (
    <div className='order-success'>
      <div className='order-success-card'>
        <div className='checkmark'>✓</div>
        <h2>Order Confirmed</h2>
        <p>Your order has been placed successfully with Cash on Delivery.</p>
        <p>Well notify you when its out for delivery.</p>
        <a className='order-success-link' href='/'>Continue browsing</a>
      </div>
    </div>
  )
}

export default OrderSuccess
