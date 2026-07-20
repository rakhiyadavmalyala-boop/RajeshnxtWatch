import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import {FaMoon} from 'react-icons/fa'
import {FiSun} from 'react-icons/fi'

import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <ThemeAndVideoContext.Consumer>
      {value => {
        const {isDarkTheme, toggleTheme} = value

        // Handle image switching based on theme
        const logoImg = isDarkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

        // Handle CSS class switching based on theme
        const navbarClass = isDarkTheme ? 'navbar-dark' : 'navbar-light'
        const themeBtnClass = isDarkTheme ? 'theme-btn-dark' : 'theme-btn-light'
        const logoutBtnClass = isDarkTheme
          ? 'logout-btn-dark'
          : 'logout-btn-light'
        const popupClass = isDarkTheme ? 'popup-dark' : 'popup-light'

        return (
          <nav className={`navbar ${navbarClass}`}>
            <Link to="/">
              <img className="header-logo" src={logoImg} alt="website logo" />
            </Link>

            <div className="nav-links-container">
              <button
                className={`theme-button ${themeBtnClass}`}
                type="button"
                data-testid="theme"
                onClick={toggleTheme}
              >
                {isDarkTheme ? <FiSun /> : <FaMoon />}
              </button>

              <img
                className="profile-image"
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                alt="profile"
              />

              <Popup
                modal
                trigger={
                  <button
                    className={`logout-button ${logoutBtnClass}`}
                    type="button"
                  >
                    Logout
                  </button>
                }
                className="popup-content"
              >
                {close => (
                  <div className={`popup-container ${popupClass}`}>
                    <p>Are you sure, you want to logout?</p>
                    <div className="popup-buttons-container">
                      <button
                        className="cancel-button"
                        type="button"
                        onClick={() => close()}
                      >
                        Cancel
                      </button>
                      <button
                        className="confirm-button"
                        type="button"
                        onClick={onClickLogout}
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                )}
              </Popup>
            </div>
          </nav>
        )
      }}
    </ThemeAndVideoContext.Consumer>
  )
}

export default withRouter(Header)
