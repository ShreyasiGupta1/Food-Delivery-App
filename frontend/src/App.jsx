import React, { useState } from 'react'
import NavBar from './components/NavBar/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'
import LoginPopUp from './components/LoginPopUp/LoginPopUp'
import OrderSuccess from './pages/OrderSuccess/OrderSuccess'
import Orders from './pages/Orders/Orders'

const App = () => {
    // Corrected: Imported useState from 'react'
    const [showLogin, setShowLogin] = useState(false)

    return (
        <>
            {showLogin ? <LoginPopUp setShowLogin={setShowLogin}/> : <></>}
            <div className='app'>
                {/* Corrected: Passed the correct function name */}
                <NavBar setShowLogin={setShowLogin} />
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/cart' element={<Cart />} />
                    <Route path='/order' element={<PlaceOrder />} />
                    <Route path='/order/success' element={<OrderSuccess />} />
                    <Route path='/orders' element={<Orders />} />
                </Routes>
            </div>
            <Footer />
        </>
    )
}

export default App