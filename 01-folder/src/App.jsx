import React from 'react'
import Card from './component/Card'

const App = () => {
  return (
    <div className="parent">
      <Card user="james" age={18} img="logo.jpg"/>
      <Card user="Kroos" age={20} img="football.jpg" />
    </div>
   
  )
}

export default App