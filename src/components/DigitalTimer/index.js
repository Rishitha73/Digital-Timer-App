import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    isPaused: true,
    timeLimit: 25, // minutes
    timeElapsed: 0, // seconds
  }

  componentWillUnmount() {
    clearInterval(this.intervalId)
  }

  startOrPauseTimer = () => {
    const {isPaused} = this.state

    if (isPaused) {
      this.intervalId = setInterval(this.tick, 1000)
    } else {
      clearInterval(this.intervalId)
    }

    this.setState(prev => ({isPaused: !prev.isPaused}))
  }

  tick = () => {
    const {timeElapsed, timeLimit} = this.state
    const totalSeconds = timeLimit * 60

    if (timeElapsed === totalSeconds) {
      clearInterval(this.intervalId)
      this.setState({isPaused: true})
    } else {
      this.setState(prev => ({
        timeElapsed: prev.timeElapsed + 1,
      }))
    }
  }

  resetTimer = () => {
    clearInterval(this.intervalId)
    this.setState({
      isPaused: true,
      timeLimit: 25,
      timeElapsed: 0,
    })
  }

  increaseTime = () => {
    const {isPaused} = this.state
    if (isPaused) {
      this.setState(prev => ({
        timeLimit: prev.timeLimit + 1,
      }))
    }
  }

  decreaseTime = () => {
    const {isPaused, timeLimit} = this.state
    if (isPaused && timeLimit > 1) {
      this.setState(prev => ({
        timeLimit: prev.timeLimit - 1,
      }))
    }
  }

  getTime = () => {
    const {timeLimit, timeElapsed} = this.state
    const remainingSeconds = timeLimit * 60 - timeElapsed

    const minutes = Math.floor(remainingSeconds / 60)
    const seconds = remainingSeconds % 60

    const stringMinutes = minutes < 10 ? `0${minutes}` : minutes
    const stringSeconds = seconds < 10 ? `0${seconds}` : seconds

    return `${stringMinutes}:${stringSeconds}`
  }

  render() {
    const {isPaused, timeLimit} = this.state
    const displayTime = this.getTime()

    return (
      <div className="bgContainer">
        <h1 className="main-heading">Digital Timer</h1>

        <div className="container">
          <div className="timerContainer">
            <div className="timer">
              <h1>{displayTime}</h1>
              <p>{isPaused ? 'Paused' : 'Running'}</p>
            </div>
          </div>

          <div className="operationsContainer">
            <div className="buttons">
              <button
                className="button"
                type="button"
                onClick={this.startOrPauseTimer}
              >
                {isPaused ? (
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/play-icon-img.png"
                    alt="play icon"
                    className="icon"
                  />
                ) : (
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/pause-icon-img.png"
                    alt="pause icon"
                    className="icon"
                  />
                )}

                {isPaused ? 'Start' : 'Pause'}
              </button>

              <button
                type="button"
                className="button"
                onClick={this.resetTimer}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  alt="reset icon"
                  className="icon"
                />
                Reset
              </button>
            </div>

            <div style={{textAlign: 'center'}}>
              <p>Set Timer Limit</p>
              <div className="timerSetContainer">
                <button
                  className="timerButton"
                  type="button"
                  onClick={this.decreaseTime}
                >
                  -
                </button>

                <p className="timerLimit">{timeLimit}</p>

                <button
                  className="timerButton"
                  type="button"
                  onClick={this.increaseTime}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
