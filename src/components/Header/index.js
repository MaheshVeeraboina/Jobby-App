import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <div className="top">
      <div className="inside">
        <div>
          <Link to="/" className="link">
            <h1 className="mahi">Mahesh Jobs</h1>
          </Link>
        </div>

        <ul className="tabs">
          <Link to="/" className="link">
            <li>Home</li>
          </Link>

          <Link to="/jobs" className="link">
            <li>Jobs</li>
          </Link>
        </ul>

        <div>
          <button className="but a" type="button" onClick={onClickLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}

export default withRouter(Header)
