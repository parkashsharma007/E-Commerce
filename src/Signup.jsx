import React, { useState } from 'react'
import { Link ,useNavigate} from 'react-router-dom'

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  })
  const navigate=useNavigate()
  const [errors, setErrors] = useState({})

  // const handleChange = (e) => {
  //   localStorage.setItem('user',JSON.stringify(form))
   
  // }

  const handleSubmit = (e) => {
    e.preventDefault()
    let newErrors = {}
    if (!form.name) {
      newErrors.name = " Please enter your name"
    }
    if (!form.email) {
      newErrors.email = "Please enter your email"
    }
    if (!form.password) {
      newErrors.password = " Please enter your password"
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      alert("Form Submitted successfully")
       localStorage.setItem('user',JSON.stringify(form))
       navigate('/')
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 w-80 rounded shadow">
        <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
           onChange={(e)=>setForm({...form,name:e.target.value})} 
          className="w-full border p-2 mb-1 rounded"
        />
        {errors.name && <p className="text-red-500 text-sm mb-2">{errors.name}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
           onChange={(e)=>setForm({...form,email:e.target.value})} 
          className="w-full border p-2 mb-1 rounded"
        />
        {errors.email && <p className="text-red-500 text-sm mb-2">{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={(e)=>setForm({...form,password:e.target.value})} 
          className="w-full border p-2 mb-1 rounded"
        />
        {errors.password && <p className="text-red-500 text-sm mb-2">{errors.password}</p>}

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link to='/login' className='text-blue-500 hover:underline'>Login</Link>
          </p>
          <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-300" />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-sky-900 text-white py-2 rounded-full hover:bg-green-700"
        >
          Signup
        </button>
      </form>
    </div>
  )
}

export default Signup
