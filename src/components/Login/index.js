import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', showError: false, err: ''}

  usernameC = event => {
    this.setState({username: event.target.value})
  }

  passwordC = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onFailure = error => {
    this.setState({showError: true, err: error})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const res = await fetch(url, options)
    const data = await res.json()
    if (res.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, showError, err} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="bgf">
        <div className="bg2">
          <div>
            <h1 className="mahi">Mahesh Jobs</h1>
          </div>
          <form className="form" onSubmit={this.submitForm}>
            <label htmlFor="username">USERNAME</label>
            <input
              type="text"
              id="username"
              placeholder="Username"
              value={username}
              onChange={this.usernameC}
              className="input"
            />
            <label htmlFor="password">PASSWORD</label>
            <input
              id="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={this.passwordC}
              className="input"
            />
            <button className="login" type="submit">
              Login
            </button>
            {showError && <p className="error">**{err}</p>}
          </form>
        </div>
      </div>
    )
  }
}
export default Login
