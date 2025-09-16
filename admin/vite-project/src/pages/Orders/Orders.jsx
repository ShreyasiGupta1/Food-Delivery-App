import React, { useEffect, useState } from 'react'
import './Orders.css'
import axios from 'axios'

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchOrders = async () => {
    try{
      setLoading(true)
      const res = await axios.get(`${url}/api/order/list`)
      if(res.data?.success){
        setOrders(res.data.data || [])
      } else {
        setError(res.data?.message || 'Failed to load orders')
      }
    } catch(e){
      setError('Network error while loading orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(()=>{
    fetchOrders()
  },[])

  if(loading){
    return <div className='orders-page'><div className='orders-card'>Loading...</div></div>
  }
  if(error){
    return <div className='orders-page'><div className='orders-card error'>{error}</div></div>
  }

  return (
    <div className='orders-page'>
      <div className='orders-card'>
        <h2>All Orders</h2>
        <div className='orders-table'>
          <div className='orders-header'>
            <div>Ref</div>
            <div>Date</div>
            <div>User</div>
            <div>Status</div>
            <div>Amount</div>
          </div>
          {orders.map(o=>{
            const ref = `ORD-${String(o._id).slice(-6).toUpperCase()}`
            return (
              <div className='orders-row' key={o._id}>
                <div>{ref}</div>
                <div>{new Date(o.date).toLocaleString()}</div>
                <div>{o.userId}</div>
                <div>{o.status}</div>
                <div>${o.amount}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Orders
