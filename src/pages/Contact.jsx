import React, { useEffect, useState } from 'react'

const Contact = () => {
  const[users,setUsers]=useState([])
  useEffect(()=>{
   const fetchUsers=async()=>{
    const res=await fetch('https://jsonplaceholder.typicode.com/users')
    const data=await res.json()
    setUsers(data)
   }
   fetchUsers()
  },[])
  return (
    <div>
      <h1>Data from API</h1>
      <ol>
        {users.map((u)=>(
          <li>{u.name}</li>
        ))}
      </ol>
    </div>
  )
}

export default Contact