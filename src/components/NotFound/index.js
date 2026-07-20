import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import './index.css'

const NotFound = () => (
  <ThemeAndVideoContext.Consumer>
    {value => (
      <div className="not-found-container">
        <Header />
        <div
          className={`nf-main ${value.isDarkTheme ? 'nf-dark' : 'nf-light'}`}
        >
          <Sidebar />
          <div className="nf-content">
            <img
              src={
                value.isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
              }
              alt="not found"
              className="nf-image"
            />
            <h2>Page Not Found</h2>
            <p>we are sorry, the page you requested could not be found.</p>
          </div>
        </div>
      </div>
    )}
  </ThemeAndVideoContext.Consumer>
)

export default NotFound
