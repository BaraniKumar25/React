import React from 'react'

import State from '../hooks/State'
import User from '../User'
import Form from '../hooks/Form'

const Home = () => {
  return (
    <div>
    <Form/>
      <State/>
      <User name="Barani" age={20}/>
    </div>
  )
}

export default Home