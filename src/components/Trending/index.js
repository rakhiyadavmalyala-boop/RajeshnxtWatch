import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import {HiFire} from 'react-icons/hi'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import './index.css'

class Trending extends Component {
  state = {videos: [], status: 'INITIAL'}

  componentDidMount() {
    this.getTrending()
  }

  getTrending = async () => {
    this.setState({status: 'LOADING'})
    const response = await fetch('https://apis.ccbp.in/videos/trending', {
      headers: {Authorization: `Bearer ${Cookies.get('jwt_token')}`},
    })
    if (response.ok) {
      const data = await response.json()
      this.setState({videos: data.videos, status: 'SUCCESS'})
    } else {
      this.setState({status: 'FAILURE'})
    }
  }

  renderSuccess = isDark => (
    <ul className="trending-list">
      {this.state.videos.map(video => (
        <Link
          to={`/videos/${video.id}`}
          className="trending-card"
          key={video.id}
        >
          <img
            src={video.thumbnail_url}
            alt="video thumbnail"
            className="trending-thumb"
          />
          <div>
            <h3
              className={
                isDark ? 'trending-title-dark' : 'trending-title-light'
              }
            >
              {video.title}
            </h3>
            <p style={{color: '#64748b'}}>{video.channel.name}</p>
            <p style={{color: '#64748b'}}>
              {video.view_count} views •{' '}
              {formatDistanceToNow(new Date(video.published_at))}
            </p>
          </div>
        </Link>
      ))}
    </ul>
  )

  render() {
    return (
      <ThemeAndVideoContext.Consumer>
        {value => (
          <div className="trending-container" data-testid="trending">
            <Header />
            <div
              className={`trending-main ${
                value.isDarkTheme ? 'trending-main-dark' : 'trending-main-light'
              }`}
            >
              <Sidebar />
              <div className="trending-right">
                <div
                  className={`trending-banner ${
                    value.isDarkTheme ? 'banner-dark' : 'banner-light'
                  }`}
                >
                  <div
                    className={
                      value.isDarkTheme ? 'icon-bg-dark' : 'icon-bg-light'
                    }
                  >
                    <HiFire size={30} color="#ff0b37" />
                  </div>
                  <h1
                    className={
                      value.isDarkTheme
                        ? 'trending-title-dark'
                        : 'trending-title-light'
                    }
                  >
                    Trending
                  </h1>
                </div>
                {this.state.status === 'LOADING' && (
                  <div data-testid="loader" style={{textAlign: 'center'}}>
                    <Loader
                      type="ThreeDots"
                      color="#3b82f6"
                      height="50"
                      width="50"
                    />
                  </div>
                )}
                {this.state.status === 'SUCCESS' &&
                  this.renderSuccess(value.isDarkTheme)}
              </div>
            </div>
          </div>
        )}
      </ThemeAndVideoContext.Consumer>
    )
  }
}
export default Trending
