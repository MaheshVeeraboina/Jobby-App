import {Component} from 'react'
import Cookies from 'js-cookie'

import {AiFillStar} from 'react-icons/ai' // or FaStar or MdStar
import {IoLocationSharp, IoBagSharp} from 'react-icons/io5'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import './index.css'

const apiStatus = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  progress: 'PROGRESS',
  initial: 'INITIAL',
}

class JobDetails extends Component {
  state = {item: [], similar: [], api: apiStatus.initial}

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    this.setState({api: apiStatus.progress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`

    const options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await fetch(url, options)
    const data = await response.json()
    const each = data.job_details
    if (response.ok === true) {
      const updatedData = {
        companyLogoUrl: each.company_logo_url,
        companyWebsiteUrl: each.company_website_url,
        id: each.id,
        employmentType: each.employment_type,
        jobDescription: each.job_description,
        lifeAtCompany: each.life_at_company,
        location: each.location,
        rating: each.rating,
        packagePerAnnum: each.package_per_annum,
        skills: each.skills,
        title: each.title,
      }

      const updatedSimilar = data.similar_jobs.map(s => ({
        companyLogoUrl: s.company_logo_url,
        id: s.id,
        employmentType: s.employment_type,
        location: s.location,
        rating: s.rating,
        title: s.title,
        jobDescription: s.job_description,
        packagePerAnnum: s.package_per_annum,
      }))

      this.setState({
        item: updatedData,
        api: apiStatus.success,
        similar: updatedSimilar,
      })
    } else {
      this.setState({api: apiStatus.failure})
    }
  }

  renderLoading = () => (
    <>
      <Header />
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </div>
    </>
  )

  renderSuccess = () => {
    const {item, similar} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      title,
      lifeAtCompany,
      location,
      rating,
      jobDescription,
      packagePerAnnum,
      skills,
      employmentType,
    } = item
    console.log(lifeAtCompany)
    return (
      <>
        <Header />
        <div className="jobDetails">
          <div className="insidee">
            <div className="topp ">
              <img
                src={companyLogoUrl}
                alt="job details company logo"
                className="company-logo"
              />
              <div>
                <h1 className="ab">{title}</h1>
                <p>
                  <AiFillStar className="star-icon" />
                  {rating}
                </p>
              </div>
            </div>
            <div className="below-top">
              <div className="leftt">
                <p>
                  <IoLocationSharp />
                  {location}
                </p>
                <p>
                  <IoBagSharp />
                  {employmentType}
                </p>
              </div>
              <div>
                <p>{packagePerAnnum}</p>
              </div>
            </div>
            <hr />
            <div>
              <div className="lll">
                <h1>Description</h1>
                <a href={companyWebsiteUrl} target="__blank">
                  Visit
                </a>
              </div>
              <p>{jobDescription}</p>
            </div>
            <div>
              <h1>Skills</h1>
              <ul className="skills-container">
                {skills.map(each => (
                  <li key={each.name} className="sk">
                    <img
                      src={each.image_url}
                      alt={each.name}
                      className="skill-image"
                    />
                    <p>{each.name}</p>
                  </li>
                ))}
              </ul>
              <h1>Life at Company</h1>
              <div className="life">
                <p>{lifeAtCompany.description}</p>
                <img
                  src={lifeAtCompany.image_url}
                  alt="life at company"
                  className="i"
                />
              </div>
            </div>
          </div>
          <h1>Similar Jobs</h1>
          <ul className="similar-jobs-container">
            {similar.map(each => (
              <li key={each.id} className="card">
                <div className="topp">
                  <img
                    src={each.companyLogoUrl}
                    alt="similar job company logo"
                    className="company-logo"
                  />
                  <div>
                    <h1 className="hhh">{each.title}</h1>
                    <p>
                      <AiFillStar className="star-icon" />
                      {each.rating}
                    </p>
                  </div>
                </div>
                <h1>Description</h1>
                <p>{each.jobDescription}</p>
                <div className="leftt">
                  <p>
                    <IoLocationSharp />
                    {each.location}
                  </p>
                  <p>
                    <IoBagSharp />
                    {each.employmentType}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </>
    )
  }

  renderFailure = () => (
    <>
      <Header />
      <div className="back">
        <img
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
          alt="failure view"
          className="fail"
        />
        <h1>Oops! Something Went Wrong</h1>
        <p>we cannot seem to find the page you are looking for</p>
        <button className="retry" type="button" onClick={this.getData}>
          Retry
        </button>
      </div>
    </>
  )

  render() {
    const {api} = this.state
    switch (api) {
      case 'SUCCESS':
        return this.renderSuccess()
      case 'PROGRESS':
        return this.renderLoading()
      case 'FAILURE':
        return this.renderFailure()
      default:
        return null
    }
  }
}

export default JobDetails
