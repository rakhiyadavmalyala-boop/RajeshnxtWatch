import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import {BiLike, BiDislike} from 'react-icons/bi'
import {CgPlayListAdd} from 'react-icons/cg'
import {formatDistanceToNow} from 'date-fns'

import Header from '../Header'
import Sidebar from '../Sidebar'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import './index.css'

class VideoItemDetails extends Component {
  state = {video: {}, status: 'INITIAL', isLiked: false, isDisliked: false}

  componentDidMount() {
    this.getVideo()
  }

  getVideo = async () => {
    this.setState({status: 'LOADING'})
    const {match} = this.props
    const response = await fetch(
      `https://apis.ccbp.in/videos/${match.params.id}`,
      {
        headers: {Authorization: `Bearer ${Cookies.get('jwt_token')}`},
      },
    )
    if (response.ok) {
      const data = await response.json()
      this.setState({video: data.video_details, status: 'SUCCESS'})
    }
  }

  clickLike = () =>
    this.setState(prev => ({isLiked: !prev.isLiked, isDisliked: false}))

  clickDislike = () =>
    this.setState(prev => ({isDisliked: !prev.isDisliked, isLiked: false}))

  renderSuccess = context => {
    const {video, isLiked, isDisliked} = this.state
    const {isDarkTheme, savedVideos, addVideo} = context
    const isSaved = savedVideos.some(v => v.id === video.id)

    return (
      <div className="video-content">
        <div className="player-wrapper">
          <ReactPlayer
            url={video.video_url}
            controls
            width="100%"
            height="100%"
          />
        </div>
        <p>{video.title}</p>
        <div className="controls-row">
          <p style={{color: '#64748b'}}>
            {video.view_count} views •{' '}
            {formatDistanceToNow(new Date(video.published_at))}
          </p>
          <div className="action-buttons">
            <button
              className={`action-btn ${
                isLiked ? 'btn-active' : 'btn-inactive'
              }`}
              onClick={this.clickLike}
            >
              <BiLike /> Like
            </button>
            <button
              className={`action-btn ${
                isDisliked ? 'btn-active' : 'btn-inactive'
              }`}
              onClick={this.clickDislike}
            >
              <BiDislike /> Dislike
            </button>
            <button
              className={`action-btn ${
                isSaved ? 'btn-active' : 'btn-inactive'
              }`}
              onClick={() => addVideo(video)}
            >
              <CgPlayListAdd /> {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
        <div className="channel-info">
          <img
            src={video.channel.profile_image_url}
            alt="channel logo"
            className="channel-logo"
          />
          <div>
            <p style={{margin: 0}}>{video.channel.name}</p>
            <p style={{color: '#64748b', fontSize: '12px'}}>
              {video.channel.subscriber_count} subscribers
            </p>
            <p>{video.description}</p>
          </div>
        </div>
      </div>
    )
  }

  render() {
    return (
      <ThemeAndVideoContext.Consumer>
        {value => (
          <div
            className="video-details-container"
            data-testid="videoItemDetails"
          >
            <Header />
            <div
              className={`video-main ${
                value.isDarkTheme ? 'bg-dark' : 'bg-light'
              }`}
            >
              <Sidebar />
              <div className="video-right">
                {this.state.status === 'SUCCESS' && this.renderSuccess(value)}
              </div>
            </div>
          </div>
        )}
      </ThemeAndVideoContext.Consumer>
    )
  }
}
export default VideoItemDetails
