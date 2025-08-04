// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'

import './index.css'

import VaccinationCoverage from '../VaccinationCoverage'
import VaccinationByGender from '../VaccinationByGender'
import VaccinationByAge from '../VaccinationByAge'

const ConstantStatus = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgressing: 'IN_PROGRESSING',
  intitial: 'INITIAL',
}

class CowinDashboard extends Component {
  state = {
    last7DaysVaccination: [],
    vaccinationByAge: [],
    vaccinationByGender: [],
    status: ConstantStatus.intitial,
  }

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    this.setState({status: ConstantStatus.inProgressing})
    const apiUrl = 'https://apis.ccbp.in/covid-vaccination-data'

    const response = await fetch(apiUrl)
    const data = await response.json()

    if (response.ok) {
      const {
        last_7_days_vaccination,
        vaccination_by_age,
        vaccination_by_gender,
      } = data

      const updatedlast7DaysVaccination = last_7_days_vaccination.map(
        eachData => ({
          dose1: eachData.dose_1,
          dose2: eachData.dose_2,
          vaccineDate: eachData.vaccine_date,
        }),
      )

      this.setState({
        last7DaysVaccination: updatedlast7DaysVaccination,
        vaccinationByAge: vaccination_by_age,
        vaccinationByGender: vaccination_by_gender,
        status: ConstantStatus.success,
      })
    } else {
      this.setState({status: ConstantStatus.failure})
    }
  }
  failureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failure"
      />
      <h1 className="failure-heading">Something went wrong</h1>
    </div>
  )
  loadingView = () => (
    <div data-testid="loader" className="loader">
      <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
    </div>
  )

  successView = () => {
    const {last7DaysVaccination, vaccinationByGender, vaccinationByAge} =
      this.state
    return (
      <div className="component-container">
        <VaccinationCoverage last7DaysVaccination={last7DaysVaccination} />
        <VaccinationByGender vaccinationByGender={vaccinationByGender} />
        <VaccinationByAge vaccinationByAge={vaccinationByAge} />
      </div>
    )
  }

  headingView = () => (
    <div className="nav-container">
      <nav className="logo-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
          alt="website logo"
          className="web-logo"
        />
        <h1 className="logo-heading">Co-WIN</h1>
      </nav>
      <h1 className="cowin-heading">CoWIN Vaccination in India</h1>
    </div>
  )

  switchCase = () => {
    const {status} = this.state
    switch (status) {
      case 'SUCCESS':
        return this.successView()
      case 'IN_PROGRESSING':
        return this.loadingView()
      case 'FAILURE':
        return this.failureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="cowinDashboard-container">
        {this.headingView()}
        {this.switchCase()}
      </div>
    )
  }
}

export default CowinDashboard
