import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useLocation, useNavigate } from "react-router-dom"
import { clearAuthMessages, login, register } from '../store/auth/authActions.js'


const LoginRegister = () => {

  const location = useLocation()
  const navigate = useNavigate()
  const isLogin = location.pathname === '/login'

  const [credentials, setCredentials] = useState({ email: '', password: '' })

  const isLoading = useSelector(storeState => storeState.authModule?.isLoading)
  const error = useSelector(storeState => storeState.authModule?.error)
  const success = useSelector(storeState => storeState.authModule?.success)

  useEffect(() => {
    clearAuthMessages()
  },[isLogin])


  const handleChange = (ev) => {
    const { name, value } = ev.target

    setCredentials(prev => ({
      ...prev,
      [name]: value
    }))

  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    
    const user = isLogin ?
     await login(credentials) 
     : 
     await register(credentials)

     if(user) navigate('/')
  }

  return (
    <section className="login-register">
      <h1>{isLogin ? 'Login' : 'Register'}</h1>
      <form
        className="login-register-form"
        onSubmit={handleSubmit}
      >
        <input
          type="email"
          name="email"
          value={credentials.email}
          onChange={handleChange} />
        <input
          type="password"
          name="password"
          value={credentials.password}
          onChange={handleChange} />
        <button type="submit" disabled={isLoading}>
          {isLogin ? 'Login' : 'Register'}
        </button>
      </form>
      {error && <p className="error-msg">{error}</p>}
      {success && <p className="success-msg">{success}</p>}
    </section>
  )
}

export default LoginRegister