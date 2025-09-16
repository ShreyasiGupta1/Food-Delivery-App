import React, { useState, useContext } from 'react';
import './NavBar.css';
import { assets } from '../../assets/assets';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
import { StoreContext } from '../../context/StoreContext';

const NavBar = ({ setShowLogin }) => {
    const [menu, setMenu] = useState("menu");
    const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
    

    


    const navigate = useNavigate(); // Initialize useNavigate hook

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        navigate("/"); // Redirect to the home page after logout
    };

    return (
        <div className='navbar'>
            <Link to='/'><img src={assets.logo} alt="" className="logo" /></Link>
            <ul className="navbar-menu">
                <li onClick={() => setMenu("home")}>
                    <Link to='/' className={menu === "home" ? "active" : ""}>home</Link>
                </li>
                <li onClick={() => setMenu("menu")}>
                    <a href='#explore-menu' className={menu === "menu" ? "active" : ""}>menu</a>
                </li>
                <li onClick={() => setMenu("mobile-app")}>
                    <a href='#app-download' className={menu === "mobile-app" ? "active" : ""}>mobile-app</a>
                </li>
                <li onClick={() => setMenu("contact-us")}>
                    <a href='#footer' className={menu === "contact-us" ? "active" : ""}>contact us</a>
                </li>
            </ul>
            <div className="navbar-right">
                <img src={assets.search_icon} alt="" />
                <div className="navbar-search-icon">
                    <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                    <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                </div>
                {!token ?
                    <button onClick={() => setShowLogin(true)}>sign in</button>
                    :
                    <div className='navbar-profile'>
                        <img src={assets.profile_icon} alt="" />
                        <ul className="nav-profile-dropdown">
                            <li onClick={() => navigate('/orders')}><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                            <hr />
                            <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li> {/* Add onClick handler */}
                        </ul>
                    </div>
                }
            </div>
        </div>
    );
};

export default NavBar;