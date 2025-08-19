import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'
import Header from '../Header'
import JobCard from '../JobCard'
import ProfileCard from '../ProfileCard'

import './index.css'

const apiStatus = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  progress: 'PROGRESS',
  initial: 'INITIAL',
}

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    jobsList: [],
    api: apiStatus.initial,
    salary: '',
    employmentTypes: {},
    searchInput: '',
  }

  componentDidMount() {
    this.getData()
  }

  onSearchKeyDown = event => {
    if (event.key === 'Enter') {
      this.getData()
    }
  }

  onSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  salaryChange = event => {
    this.setState({salary: event.target.value}, this.getData)
  }

  onEmployment = event => {
    const {name, checked} = event.target
    this.setState(
      prev => ({
        employmentTypes: {
          ...prev.employmentTypes,
          [name]: checked,
        },
      }),
      this.getData,
    )
  }

  getData = async () => {
    const {employmentTypes, salary, searchInput} = this.state
    console.log(salary)
    const token = Cookies.get('jwt_token')

    const selectedTypes = Object.keys(employmentTypes)
      .filter(type => employmentTypes[type])
      .join(',')

    const url = `https://apis.ccbp.in/jobs?employment_type=${selectedTypes}&minimum_package=${salary}&search=${searchInput}`

    const options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await fetch(url, options)

    if (response.ok === true) {
      const data = await response.json()
      const updatedData = data.jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        id: each.id,
        employmentType: each.employment_type,
        location: each.location,
        rating: each.rating,
        title: each.title,
        jobDescription: each.job_description,
        packagePerAnnum: each.package_per_annum,
      }))
      this.setState({jobsList: updatedData, api: apiStatus.success})
    } else {
      this.setState({api: apiStatus.failure})
    }
  }

  onclick = () => {
    this.getData()
  }

  renderJobsSection = () => {
    const {api, jobsList} = this.state

    switch (api) {
      case apiStatus.progress:
        return this.renderLoading()

      case apiStatus.success:
        return jobsList.length > 0 ? (
          <ul>
            {jobsList.map(each => (
              <JobCard key={each.id} data={each} />
            ))}
          </ul>
        ) : (
          <div className="no-jobs-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
              alt="no jobs"
              className="no-jobs-img"
            />
            <h1 className="no-jobs">No Jobs Found</h1>
            <p className="no-jobs">
              We could not find any jobs. Try other filters.
            </p>
          </div>
        )

      case apiStatus.failure:
        return (
          <div className="jobs-error-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
              alt="failure view"
              className="jobs-error-img"
            />
            <h1>Oops! Something Went Wrong</h1>
            <p>We cannot seem to find the page you are looking for</p>
            <button className="retry" type="button" onClick={this.getData}>
              Retry
            </button>
          </div>
        )

      default:
        return null
    }
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  render() {
    const {jobsList, employmentTypes, salary, searchInput} = this.state
    console.log(jobsList)

    return (
      <>
        <Header />
        <div className="jobs">
          <div className="left">
            <ProfileCard />
            <hr />

            <div className="e">
              <h1>Type of Employment</h1>
              <ul>
                {employmentTypesList.map(each => (
                  <li key={each.employmentTypeId}>
                    <label>
                      <input
                        type="checkbox"
                        name={each.employmentTypeId}
                        onChange={this.onEmployment}
                        checked={!!employmentTypes[each.employmentTypeId]}
                      />
                      {each.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <div className="e">
              <h1>Salary Range</h1>
              <ul>
                {salaryRangesList.map(each => (
                  <li key={each.salaryRangeId}>
                    <label>
                      <input
                        type="radio"
                        name="salary"
                        value={each.salaryRangeId}
                        onChange={this.salaryChange}
                        checked={salary === each.salaryRangeId}
                      />
                      {each.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="right">
            <div className="search-container">
              <input
                type="search"
                className="search"
                placeholder="Search"
                onChange={this.onSearch}
                value={searchInput}
                onKeyDown={this.onSearchKeyDown}
              />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.onclick}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobsSection()}
          </div>
        </div>
      </>
    )
  }
}
export default Jobs
