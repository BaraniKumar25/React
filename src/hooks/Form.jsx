import React, { useState } from 'react'

const Form = () => {
    const[form,setForm]=useState({
        name:"",
        age:"",
        email:""
    })
    const handleChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(form)
    }
  return (
    <div>
        <h1>Form</h1>
        <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name: </label>
        <input type="text" name="name" value={form.name} onChange={handleChange}/><br></br><br></br>
        <label htmlFor="age">Age: </label>
        <input type="number" name="age" value={form.age} onChange={handleChange}/><br></br><br></br>
        <label htmlFor="email">Email id: </label>
        <input type="email" name="email" value={form.email} onChange={handleChange}/><br></br><br></br>
        <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Form