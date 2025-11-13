import React, { useState, useEffect, useCallback } from 'react'

function App() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState([])

  // Format time to HH:MM:SS.mmm
  const formatTime = useCallback((timeInMs) => {
    const hours = Math.floor(timeInMs / 3600000)
    const minutes = Math.floor((timeInMs % 3600000) / 60000)
    const seconds = Math.floor((timeInMs % 60000) / 1000)
    const milliseconds = Math.floor((timeInMs % 1000) / 10)

    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds
      .toString()
      .padStart(2, '0')}`
  }, [])

  // Handle start/stop
  const handleStartStop = () => {
    setIsRunning(!isRunning)
  }

  // Handle reset
  const handleReset = () => {
    setTime(0)
    setIsRunning(false)
    setLaps([])
  }

  // Handle lap
  const handleLap = () => {
    if (isRunning) {
      setLaps(prevLaps => [...prevLaps, time])
    }
  }

  // Find fastest and slowest lap times
  const getLapExtremes = () => {
    if (laps.length < 2) return { fastest: null, slowest: null }
    
    const fastest = Math.min(...laps)
    const slowest = Math.max(...laps)
    return { fastest, slowest }
  }

  const { fastest, slowest } = getLapExtremes()

  // Timer effect
  useEffect(() => {
    let intervalId
    
    if (isRunning) {
      intervalId = setInterval(() => {
        setTime(prevTime => prevTime + 10) // Update every 10ms for smooth display
      }, 10)
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [isRunning])

  return (
    <div className="stopwatch-container">
      <h1 className="stopwatch-title">React Stopwatch</h1>
      
      <div className="time-display">
        {formatTime(time)}
      </div>

      <div className="controls">
        <button 
          className={`btn ${isRunning ? 'btn-pause' : 'btn-start'}`}
          onClick={handleStartStop}
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        
        <button 
          className="btn btn-reset"
          onClick={handleReset}
          disabled={time === 0 && laps.length === 0}
        >
          Reset
        </button>
        
        <button 
          className="btn btn-lap"
          onClick={handleLap}
          disabled={!isRunning}
        >
          Lap
        </button>
      </div>

      {laps.length > 0 && (
        <div className="laps-section">
          <h2 className="laps-title">Laps</h2>
          <div className="laps-list">
            {laps.map((lapTime, index) => {
              const lapNumber = laps.length - index
              let className = 'lap-item'
              
              if (lapTime === fastest && fastest !== slowest) {
                className += ' fastest-lap'
              } else if (lapTime === slowest && fastest !== slowest) {
                className += ' slowest-lap'
              }

              return (
                <div key={index} className={className}>
                  <span className="lap-number">Lap {lapNumber}</span>
                  <span className="lap-time">{formatTime(lapTime)}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default App