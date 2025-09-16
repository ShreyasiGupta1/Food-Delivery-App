import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './SignUp.css'

const SignUp = () => {
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const navigate = useNavigate()

	const handleSubmit = (event) => {
		event.preventDefault()
		// TODO: Integrate with real signup. For now, redirect to home.
		navigate('/')
	}

	return (
		<div className='auth-page'>
			<form className='auth-card' onSubmit={handleSubmit}>
				<h2>Sign up</h2>
				<label htmlFor='name'>Name</label>
				<input
					id='name'
					type='text'
					value={name}
					onChange={(e) => setName(e.target.value)}
					required
					placeholder='Your name'
				/>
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
					placeholder='Create a password'
				/>
				<button type='submit' className='auth-button'>Create account</button>
				<p className='auth-switch'>
					Already have an account? <Link to='/login'>Log in</Link>
				</p>
			</form>
		</div>
	)
}

export default SignUp



