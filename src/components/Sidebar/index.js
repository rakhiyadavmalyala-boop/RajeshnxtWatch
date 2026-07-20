import {Link} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {CgPlayListAdd} from 'react-icons/cg'

import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import './index.css'

const Sidebar = () => (
  <ThemeAndVideoContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const sidebarThemeClass = isDarkTheme ? 'sidebar-dark' : 'sidebar-light'
      const navItemThemeClass = isDarkTheme ? 'nav-item-dark' : 'nav-item-light'
      const contactThemeClass = isDarkTheme ? 'contact-dark' : 'contact-light'
      const iconColor = isDarkTheme ? '#ffffff' : '#000000'

      return (
        <div className={`sidebar-container ${sidebarThemeClass}`}>
          <ul className="nav-items-container">
            <Link to="/" className="nav-link">
              <li className={`nav-item ${navItemThemeClass}`}>
                <AiFillHome size={20} color={iconColor} />
                <span className="nav-text">Home</span>
              </li>
            </Link>
            <Link to="/trending" className="nav-link">
              <li className={`nav-item ${navItemThemeClass}`}>
                <HiFire size={20} color={iconColor} />
                <span className="nav-text">Trending</span>
              </li>
            </Link>
            <Link to="/gaming" className="nav-link">
              <li className={`nav-item ${navItemThemeClass}`}>
                <SiYoutubegaming size={20} color={iconColor} />
                <span className="nav-text">Gaming</span>
              </li>
            </Link>
            <Link to="/saved-videos" className="nav-link">
              <li className={`nav-item ${navItemThemeClass}`}>
                <CgPlayListAdd size={20} color={iconColor} />
                <span className="nav-text">Saved Videos</span>
              </li>
            </Link>
          </ul>

          <div className={`contact-info-container ${contactThemeClass}`}>
            <p className="contact-heading">CONTACT US</p>
            <div className="social-icons-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
                className="social-icon"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
                className="social-icon"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
                className="social-icon"
              />
            </div>
            <p className="contact-description">
              Enjoy! Now to see your channels and recommendations!
            </p>
          </div>
        </div>
      )
    }}
  </ThemeAndVideoContext.Consumer>
)

export default Sidebar
