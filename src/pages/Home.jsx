import React, { createContext } from 'react'

import State from '../hooks/State'
import User from '../User'
import Form from '../hooks/Form'
export const userContext=createContext()

const Home = () => {
  return (
    <div>
      <userContext.Provider value="asdfg">
        
      </userContext.Provider>
    <Form/>
      <State/>
      <User name="Barani" age={20}/>
    </div>
  )
}

export default Home