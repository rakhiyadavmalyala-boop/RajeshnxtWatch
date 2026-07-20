import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import './index.css'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showPassword: true,
    showSubmitError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onChangeShowPassword = event => {
    this.setState({showPassword: event.target.checked})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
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
    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {
      username,
      password,
      showPassword,
      showSubmitError,
      errorMsg,
    } = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <ThemeAndVideoContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const logoImage = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          const bgClass = isDarkTheme ? 'login-bg-dark' : 'login-bg-light'
          const formClass = isDarkTheme ? 'form-dark' : 'form-light'
          const labelClass = isDarkTheme ? 'label-dark' : 'label-light'
          const inputClass = isDarkTheme ? 'input-dark' : 'input-light'
          const checkboxClass = isDarkTheme ? 'checkbox-dark' : 'checkbox-light'

          return (
            <div className={`login-bg-container ${bgClass}`}>
              <form
                className={`form-container ${formClass}`}
                onSubmit={this.submitForm}
              >
                <img
                  className="login-logo"
                  src={logoImage}
                  alt="website logo"
                />

                <label
                  className={`input-label ${labelClass}`}
                  htmlFor="username"
                >
                  USERNAME
                </label>
                <input
                  className={`input-field ${inputClass}`}
                  type="text"
                  id="username"
                  value={username}
                  onChange={this.onChangeUsername}
                  placeholder="Username"
                />

                <label
                  className={`input-label ${labelClass}`}
                  htmlFor="password"
                >
                  PASSWORD
                </label>
                <input
                  className={`input-field ${inputClass}`}
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={this.onChangePassword}
                  placeholder="Password"
                />

                <div className="checkbox-container">
                  <input
                    type="checkbox"
                    id="showPassword"
                    checked={showPassword}
                    onChange={this.onChangeShowPassword}
                  />
                  <label
                    className={`checkbox-label ${checkboxClass}`}
                    htmlFor="showPassword"
                  >
                    Show Password
                  </label>
                </div>

                <button className="login-button" type="submit">
                  Login
                </button>
                {showSubmitError && <p className="error-msg">*{errorMsg}</p>}
              </form>
            </div>
          )
        }}
      </ThemeAndVideoContext.Consumer>
    )
  }
}

export default LoginForm
