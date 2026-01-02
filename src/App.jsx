import { Route, Routes } from "react-router-dom"
import Form from "./hooks/Form"
import State from "./hooks/State"
import User from "./User"
import Home from "./pages/Home"
import Service from "./pages/Service"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Navbar from "./pages/Navbar"

const App = () => {
  return (
    <>
    <h1>App</h1>
    <Navbar/>
    <Routes>
      <Route path="/"element={<Home/>}> </Route>
       <Route path="/about"element={<About/>}> </Route>
        <Route path="/services"element={<Service/>}> </Route>
         <Route path="/contact"element={<Contact/>}> </Route>
    </Routes>
      
    </>
  )
}

export default App