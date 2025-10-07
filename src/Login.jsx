import React, { useState } from "react";
import {useNavigate} from 'react-router-dom'



const Login = () => {

const [logindata,setLogindata]=useState({
  email:'',
  password:'',
})

  const[signupdata,setSignupdata]=useState([])
  const [errors,setErrors]=useState({})
  const navigate=useNavigate()


  const handleSubmit = (e) => {
    e.preventDefault();

let arr={}
   // const arr = {}
    if(!(logindata.email)){
    arr.email="email is reqired"
    }
    if(!(logindata.password)){
      arr.password="password is reqired"
    }
    setErrors(arr)
    const result = JSON.parse(localStorage.getItem('user'))
    setSignupdata(result)
   // console.log(signupdata.email)
   //  console.log(signupdata.password)
    if(!result){
      alert("please first signup")
      navigate("/signup")
    }

    if(Object.keys(arr).length===0)
    {
      if((logindata.email!==signupdata.email)){
        alert("please enter valid email")
        return;
      }
    
    if((logindata.password!==signupdata.password)){
      alert("please enter valid password")
      return;
    }
    alert("login sucessfully")
    navigate('/')
    }
   
  }

  return (
    

    <div className="flex items-center justify-content ml-110 h-screen ">
      <div className="hover:bg-white  p-8">
        <h2 className="text-2xl font-bold text-center ">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          
          <div>
            <label className="font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email.."
                value={logindata.email}
              onChange={(e) => setLogindata({ ...logindata, email: e.target.value })}
              className="w-full border-black-500 border rounded px-3 py-2"
          
            />
            
           {errors.email && <p className="text-red-500 text-sm mb-2">{errors.email}</p>}

          </div>
          <div>
            <label className=" font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter your password.."
              value={logindata.password}
              onChange={(e) => setLogindata({...logindata,password:e.target.value})}
              className="w-full border rounded px-3 py-2 "
              
            />
            {errors.password && <p className="text-red-500 text-sm mb-2">{errors.password}</p>}
          </div>
          <button
           
            className="w-50 ml-14 bg-sky-900 text-white py-3 rounded-full hover:bg-green-700"
                 >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
export default Login;
