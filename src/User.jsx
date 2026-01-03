import { useContext } from "react"
import { userContext } from "./pages/Home"

const User = ({name,age}) => {
  const a=useContext(userContext)
  return (
    <div>
      <h2>useContext value:{a}</h2>
        I am {name} ,my age is {age}
    </div>
  )
}

export default User