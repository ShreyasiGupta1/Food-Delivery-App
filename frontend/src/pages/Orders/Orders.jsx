import React, { useContext, useEffect, useMemo, useState } from 'react'
import './Orders.css'
import { StoreContext } from '../../context/StoreContext'

const Orders = () => {
  const { fetchUserOrders, cancelOrder, food_list } = useContext(StoreContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [openOrderId, setOpenOrderId] = useState('')
  const [workingId, setWorkingId] = useState('')

  const foodById = useMemo(()=>{
    const map = new Map()
    for(const f of food_list){
      map.set(String(f._id), f)
    }
    return map
  },[food_list])

  useEffect(()=>{
    const load = async ()=>{
      try{
        setLoading(true)
        const res = await fetchUserOrders()
        if(res.success){
          setOrders(res.data || [])
        } else {
          setError(res.message || 'Failed to load orders')
        }
      } catch(e){
        setError('Failed to load orders')
      } finally {
        setLoading(false)
      }
    }
    load()
  },[])

  const toggle = (id)=>{
    setOpenOrderId(prev => prev === id ? '' : id)
  }

  const onCancel = async (orderId) => {
    try{
      setWorkingId(orderId)
      const res = await cancelOrder(orderId)
      if(res.success){
        setOrders(prev => prev.filter(o => o._id !== orderId))
      } else {
        setError(res.message || 'Unable to cancel order')
      }
    } finally {
      setWorkingId('')
    }
  }

  const formatRef = (id) => {
    const core = String(id).slice(-6).toUpperCase()
    return `ORD-${core.slice(0,3)}-${core.slice(3)}`
  }

  if(loading){
    return <div className='orders'><div className='orders-card'>Loading your orders...</div></div>
  }

  if(error){
    return <div className='orders'><div className='orders-card error'>{error}</div></div>
  }

  return (
    <div className='orders'>
      <div className='orders-card'>
        <h2>My Orders</h2>
        {orders.length === 0 ? (
          <p>You have no orders yet.</p>
        ) : (
          <div className='orders-list'>
            {orders.map((order)=>{
              const totalItems = (order.items || []).reduce((sum, i)=> sum + (i.quantity || 0), 0)
              const isOpen = openOrderId === order._id
              const cancellable = order.status !== 'Delivered'
              const orderRef = formatRef(order._id)
              return (
                <div className='order-row' key={order._id}>
                  <div className='order-row-main'>
                    <div>
                      <div className='order-ref'>Order Ref: {orderRef}</div>
                      <div className='order-meta'>
                        <span>{new Date(order.date).toLocaleString()}</span>
                        <span>•</span>
                        <span>{order.status}</span>
                        <span>•</span>
                        <span>{order.payment ? 'Paid' : 'Cash on Delivery'}</span>
                      </div>
                    </div>
                    <div className='order-amount'>${order.amount}</div>
                    <div className='order-count'>{totalItems} items</div>
                    <div className='order-actions'>
                      <button className='order-toggle' onClick={()=>toggle(order._id)}>
                        {isOpen ? 'Hide details' : 'View details'}
                      </button>
                      {cancellable && (
                        <button className='order-cancel' disabled={workingId===order._id} onClick={()=>onCancel(order._id)}>
                          {workingId===order._id ? 'Cancelling...' : 'Cancel order'}
                        </button>
                      )}
                    </div>
                  </div>

                  {isOpen && (
                    <div className='order-details'>
                      <div className='order-items'>
                        {(order.items || []).map((it, idx)=>{
                          const food = foodById.get(String(it.id))
                          return (
                            <div className='order-item' key={idx}>
                              {food?.image && <img src={food.image} alt={food?.name || 'Item'} />}
                              <div className='order-item-info'>
                                <div className='order-item-name'>{food?.name || `Item ${it.id}`}</div>
                                <div className='order-item-meta'>Qty: {it.quantity} · Price: ${food?.price ?? '-'} {food?.price && `· Subtotal: $${(food.price * (it.quantity || 0))}`}</div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      <div className='order-address'>
                        <div className='addr-title'>Delivery Address</div>
                        <div className='addr-lines'>
                          <div>{order.address?.firstName} {order.address?.lastName}</div>
                          <div>{order.address?.street}</div>
                          <div>{order.address?.city}, {order.address?.state} {order.address?.zip}</div>
                          <div>{order.address?.country}</div>
                          <div>{order.address?.phone}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders
