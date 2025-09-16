import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'
const PlaceOrder = () => {
  const {getTotalCartAmount, placeOrder, token}=useContext(StoreContext)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: ""
  })
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" })

  const onChange = (e)=>{
    const {name, value} = e.target
    setFormData(prev=>({...prev, [name]: value}))
  }

  const onSubmit = async (e)=>{
    e.preventDefault()
    if(!token){
      setStatusMessage({ type: "error", text: "Please login to place order" })
      return
    }
    const total = getTotalCartAmount()
    if(total === 0){
      setStatusMessage({ type: "error", text: "Your cart is empty. Add items before placing the order." })
      return
    }
    setStatusMessage({ type: "", text: "" })
    const address = formData
    const res = await placeOrder({ address })
    if(res.success){
      navigate('/order/success')
    } else {
      setStatusMessage({ type: "error", text: res.message || "Failed to place order" })
    }
  }

  const messageStyle = statusMessage.type === "success"
    ? { color: "#0f766e", background: "#ecfdf5", padding: "10px", borderRadius: "6px", marginTop: "10px", fontSize: "14px" }
    : statusMessage.type === "error"
      ? { color: "#991b1b", background: "#fef2f2", padding: "10px", borderRadius: "6px", marginTop: "10px", fontSize: "14px" }
      : {}

  return (
    <form className='place-order' onSubmit={onSubmit}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input type="text" name="firstName" value={formData.firstName} onChange={onChange} placeholder='First name'/>
          <input type="text" name="lastName" value={formData.lastName} onChange={onChange} placeholder='Last name'/>
        </div>
        <input type="email" name="email" value={formData.email} onChange={onChange} placeholder='Email address'/>
        <input type="text" name="street" value={formData.street} onChange={onChange} placeholder='street'/>
        <div className="multi-fields">
          <input type="text" name="city" value={formData.city} onChange={onChange} placeholder='City'/>
          <input type="text" name="state" value={formData.state} onChange={onChange} placeholder='State'/>
        </div>
        <div className="multi-fields">
          <input type="text" name="zip" value={formData.zip} onChange={onChange} placeholder='Zip code'/>
          <input type="text" name="country" value={formData.country} onChange={onChange} placeholder='Country'/>
        </div>
        <input type="text" name="phone" value={formData.phone} onChange={onChange} placeholder='phone'/>
      </div>
      <div className="place-order-right">
          <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-detals">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-detals">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount()===0?0:2}</p>
            </div>
            <hr />
            <div className="cart-total-detals">
              <b>Total</b>
              <b>${getTotalCartAmount()===0?0:getTotalCartAmount() + 2}</b>
            </div>
          </div>
          <button type="submit">PLACE ORDER (Cash on Delivery)</button>
          {statusMessage.text ? (
            <div style={messageStyle}>{statusMessage.text}</div>
          ) : null}
        </div> 
      </div>
    </form>
  )
}

export default PlaceOrder
