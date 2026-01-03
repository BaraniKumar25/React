import React, { useEffect, useState } from 'react'

const Service = () => {
  const[comments,setComments]=useState([])
    useEffect(()=>{
     const fetchComments=async()=>{
      const res=await fetch('https://jsonplaceholder.typicode.com/comments')
      const data=await res.json()
      setComments(data)
     }
     fetchComments()
    },[])
  return (
    <div>Service
      <h1>Data from API</h1>
      <ol>
        {comments.map((cmt)=>(
          <li>{cmt.name}</li>
        ))}
      </ol>
    </div>
  )
}

export default Service