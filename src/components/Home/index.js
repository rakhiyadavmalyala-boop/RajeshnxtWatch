import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {AiOutlineSearch, AiOutlineClose} from 'react-icons/ai'

import Header from '../Header'
import Sidebar from '../Sidebar'
import HomeVideoCard from '../HomeVideoCard' // Ensure this is also converted if you use this method
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    videosList: [],
    searchInput: '',
    apiStatus: apiStatusConstants.initial,
    showBanner: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        channel: each.channel,
        viewCount: each.view_count,
        publishedAt: each.published_at,
      }))
      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = () => {
    this.getVideos()
  }

  closeBanner = () => {
    this.setState({showBanner: false})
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
    if (videosList.length === 0) {
      return (
        <div
          style={{
            textAlign: 'center',
            marginTop: '50px',
            color: isDarkTheme ? 'white' : 'black',
          }}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
            width="300px"
          />
          <h2>No Search results found</h2>
          <p>Try different key words or remove search filter</p>
          <button type="button" onClick={this.getVideos}>
            Retry
          </button>
        </div>
      )
    }
    return (
      <ul className="video-list">
        {videosList.map(video => (
          <HomeVideoCard
            key={video.id}
            video={video}
            isDarkTheme={isDarkTheme}
          />
        ))}
      </ul>
    )
  }

  render() {
    const {searchInput, showBanner} = this.state

    return (
      <ThemeAndVideoContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const mainThemeClass = isDarkTheme ? 'main-dark' : 'main-light'
          const searchContainerClass = isDarkTheme
            ? 'search-dark'
            : 'search-light'
          const searchInputClass = isDarkTheme
            ? 'search-input-dark'
            : 'search-input-light'
          const searchBtnClass = isDarkTheme
            ? 'search-btn-dark'
            : 'search-btn-light'

          return (
            <div className="home-container" data-testid="home">
              <Header />
              <div className={`main-content ${mainThemeClass}`}>
                <Sidebar />
                <div className="right-column">
                  {showBanner && (
                    <div className="banner-section" data-testid="banner">
                      <div>
                        <img
                          className="banner-logo"
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                          alt="nxt watch logo"
                        />
                        <p>Buy Nxt Watch Premium prepaid plans with UPI</p>
                        <button type="button">GET IT NOW</button>
                      </div>
                      <button
                        className="close-button"
                        type="button"
                        data-testid="close"
                        onClick={this.closeBanner}
                      >
                        <AiOutlineClose size={20} />
                      </button>
                    </div>
                  )}

                  <div className={`search-container ${searchContainerClass}`}>
                    <input
                      className={`search-input ${searchInputClass}`}
                      type="text"
                      placeholder="Search"
                      value={searchInput}
                      onChange={this.onChangeSearchInput}
                    />
                    <button
                      className={`search-button ${searchBtnClass}`}
                      type="button"
                      data-testid="searchButton"
                      onClick={this.onClickSearch}
                    >
                      <AiOutlineSearch
                        size={20}
                        color={isDarkTheme ? '#ffffff' : '#000000'}
                      />
                    </button>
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

export default Home
