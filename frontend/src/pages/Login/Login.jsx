import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

const Login = () => {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const navigate = useNavigate()

	const handleSubmit = (event) => {
		event.preventDefault()
		// TODO: Integrate with real auth. For now, redirect to home.
		navigate('/')
	}

	return (
		<div className='auth-page'>
			<form className='auth-card' onSubmit={handleSubmit}>
				<h2>Login</h2>
				<label htmlFor='email'>Email</label>
				<input
					id='email'
					type='email'
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					required
					placeholder='you@example.com'
				/>
				<label htmlFor='password'>Password</label>
				<input
					id='password'
					type='password'
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					required
					placeholder='Your password'
				/>
				<button type='submit' className='auth-button'>Login</button>
				<p className='auth-switch'>
					Don't have an account? <Link to='/signup'>Sign up</Link>
				</p>
			</form>
		</div>
	)
}

export default Login



