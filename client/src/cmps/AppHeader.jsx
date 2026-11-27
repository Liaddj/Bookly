import { useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { logout } from "../store/auth/authActions"





const AppHeader = () => {

    const user = useSelector(storeState => storeState.authModule?.user)
    const navigate = useNavigate()
    const handleLogout = async () => {
        const isSuccess = await logout()

        if (isSuccess) navigate('/')
    }

    return (
        <header
            className="app-header full"
        >
            <Link to="/" className="link-header">Bookly</Link>

            {user ?
                <nav>
                    <Link to="/appointments" className="link-to-header">My Appointments </Link>
                    {user.role === 'admin' &&
                        <Link to="/admin">Admin Dashboard </Link>}
                </nav>
                :
                <nav>
                    <button> <Link to="/login">Login</Link></button>
                    <button><Link to="/register">register</Link></button>

                </nav>
            }
            {user &&
                <div className="user-login-header flex">
                    <p className="p-email-header">{user.email}</p>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            }

        </header>
    )
}

export default AppHeader