import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {SiYoutubegaming} from 'react-icons/si'

import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Gaming extends Component {
  state = {
    videosList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        viewCount: each.view_count,
      }))
      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => (
    <div
      className="loader-container"
      data-testid="loader"
      style={{textAlign: 'center', marginTop: '50px'}}
    >
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </div>
  )

  renderSuccessView = isDarkTheme => {
    const {videosList} = this.state
    const textClass = isDarkTheme ? 'text-dark' : 'text-light'

    return (
      <ul className="gaming-video-list">
        {videosList.map(video => (
          <li className="gaming-card" key={video.id}>
            <img
              className="gaming-thumbnail"
              src={video.thumbnailUrl}
              alt="video thumbnail"
            />
            <p className={`gaming-title ${textClass}`}>{video.title}</p>
            <p className="gaming-view-count">
              {video.viewCount} Watching Worldwide
            </p>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    return (
      <ThemeAndVideoContext.Consumer>
        {value => {
          const {isDarkTheme} = value

          const mainBgClass = isDarkTheme
            ? 'gaming-main-dark'
            : 'gaming-main-light'
          const bannerClass = isDarkTheme ? 'banner-dark' : 'banner-light'
          const iconBgClass = isDarkTheme ? 'icon-dark' : 'icon-light'
          const textClass = isDarkTheme ? 'text-dark' : 'text-light'

          return (
            <div className="gaming-container" data-testid="gaming">
              <Header />
              <div className={`gaming-main-content ${mainBgClass}`}>
                <Sidebar />
                <div className="gaming-right-column">
                  <div className={`gaming-header-banner ${bannerClass}`}>
                    <div className={`gaming-icon-container ${iconBgClass}`}>
                      <SiYoutubegaming size={30} color="#ff0b37" />
                    </div>
                    <h1 className={`gaming-header-text ${textClass}`}>
                      Gaming
                    </h1>
                  </div>

                  {this.state.apiStatus === apiStatusConstants.inProgress &&
                    this.renderLoadingView()}
                  {this.state.apiStatus === apiStatusConstants.success &&
                    this.renderSuccessView(isDarkTheme)}
                </div>
              </div>
            </div>
          )
        }}
      </ThemeAndVideoContext.Consumer>
    )
  }
}

export default Gaming
