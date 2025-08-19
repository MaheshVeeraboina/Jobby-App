import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import './index.css'

const apiStatus = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  progress: 'PROGRESS',
  initial: 'INITIAL',
}

class ProfileCard extends Component {
  state = {profile: {}, api: apiStatus.initial}

  componentDidMount() {
    this.getP()
  }

  getP = async () => {
    this.setState({api: apiStatus.progress})
    const token = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
    const res = await fetch(url, options)

    if (res.ok === true) {
      const data = await res.json()
      const each = data.profile_details
      const updatedData = {
        name: each.name,
        profileImageUrl: each.profile_image_url,
        shortBio: each.short_bio,
      }
      this.setState({profile: updatedData, api: apiStatus.success})
    } else {
      this.setState({api: apiStatus.failure})
    }
  }

  renderSuccess = () => {
    const {profile} = this.state
    const {profileImageUrl} = profile

    return (
      <div className="profile">
        <img src={profileImageUrl} alt="profile" className="p-image" />
        <h1>Mahesh Yadav</h1>
        <p>A MERN Fullstack Developer</p>
      </div>
    )
  }

  renderLoading = () => (
    <div className="failureP">
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </div>
    </div>
  )

  renderFailure = () => (
    <div className="failureP">
      <button className="retry" onClick={this.getP} type="button">
        Retry
      </button>
    </div>
  )

  renderAll = () => {
    const {api} = this.state
    switch (api) {
      case 'PROGRESS':
        return this.renderLoading()
      case 'SUCCESS':
        return this.renderSuccess()

      case 'FAILURE':
        return this.renderFailure()

      default:
        return null
    }
  }

  render() {
    return this.renderAll()
  }
}
export default ProfileCard
