import {AiFillStar} from 'react-icons/ai' // or FaStar or MdStar
import {Link} from 'react-router-dom'
import {IoLocationSharp, IoBagSharp} from 'react-icons/io5'

import './index.css'

const JobCard = props => {
  const {data} = props
  const {
    id,
    location,
    rating,
    title,
    jobDescription,
    companyLogoUrl,
    packagePerAnnum,
    employmentType,
  } = data
  return (
    <Link to={`/jobs/${id}`} className="link-item">
      <li className="job-Card">
        <div className="topp">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div>
            <h1 className="hhh">{title}</h1>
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
          <h1>Description</h1>
          <p>{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}
export default JobCard
