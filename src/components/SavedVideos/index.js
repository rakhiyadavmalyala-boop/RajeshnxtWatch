import {Link} from 'react-router-dom'
import {HiFire} from 'react-icons/hi'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import '../Trending/index.css' // Reusing trending styles for lists

const SavedVideos = () => (
  <ThemeAndVideoContext.Consumer>
    {value => {
      const {isDarkTheme, savedVideos} = value
      const showEmpty = savedVideos.length === 0

      return (
        <div className="trending-container" data-testid="savedVideos">
          <Header />
          <div
            className={`trending-main ${
              isDarkTheme ? 'trending-main-dark' : 'trending-main-light'
            }`}
          >
            <Sidebar />
            <div className="trending-right">
              {showEmpty ? (
                <div
                  style={{
                    textAlign: 'center',
                    marginTop: '100px',
                    color: isDarkTheme ? '#fff' : '#000',
                  }}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                    width="300px"
                  />
                  <h2>No saved videos found</h2>
                  <p>You can save your videos while watching them</p>
                </div>
              ) : (
                <>
                  <div
                    className={`trending-banner ${
                      isDarkTheme ? 'banner-dark' : 'banner-light'
                    }`}
                  >
                    <div
                      className={isDarkTheme ? 'icon-bg-dark' : 'icon-bg-light'}
                    >
                      <HiFire size={30} color="#ff0b37" />
                    </div>
                    <h1
                      className={
                        isDarkTheme
                          ? 'trending-title-dark'
                          : 'trending-title-light'
                      }
                    >
                      Saved Videos
                    </h1>
                  </div>
                  <ul className="trending-list">
                    {savedVideos.map(video => (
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
                              isDarkTheme
                                ? 'trending-title-dark'
                                : 'trending-title-light'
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
                </>
              )}
            </div>
          </div>
        </div>
      )
    }}
  </ThemeAndVideoContext.Consumer>
)
export default SavedVideos
