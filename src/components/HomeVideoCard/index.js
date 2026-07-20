import {Link} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'
import './index.css'

const HomeVideoCard = props => {
  const {video, isDarkTheme} = props
  const {id, title, thumbnailUrl, channel, viewCount, publishedAt} = video

  const dateFormatted = formatDistanceToNow(new Date(publishedAt))
  const titleClass = isDarkTheme ? 'title-dark' : 'title-light'

  return (
    <Link to={`/videos/${id}`} className="home-video-link">
      <li className="home-video-card">
        <img
          className="home-video-thumbnail"
          src={thumbnailUrl}
          alt="video thumbnail"
        />
        <div className="video-details-container">
          <img
            className="channel-profile-image"
            src={channel.profile_image_url}
            alt="channel logo"
          />
          <div className="video-info">
            <p className={`video-title ${titleClass}`}>{title}</p>
            <p className="channel-name">{channel.name}</p>
            <p className="views-date">
              {viewCount} views • {dateFormatted}
            </p>
          </div>
        </div>
      </li>
    </Link>
  )
}

export default HomeVideoCard
