import React from 'react'
import "./WeatherWidget.css";
const WeatherWidget = () => {

  return (
    <div className='weather-container'>
        <span>🌥️</span>
        <p className='degree-num'>30 °C</p>
        <h4>Maruk U</h4>
    </div>
  )
}

export default WeatherWidget;