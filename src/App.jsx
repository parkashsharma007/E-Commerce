import React, { useEffect, useState } from 'react'
import Header from './Header'
import Login from './Login'
import Signup from './Signup.jsx'
import Productdetail from './Productdetail.jsx'
import {BrowserRouter,Routes,Route} from 'react-router-dom'



const App = () => {
  
  return (
    <div>
      <BrowserRouter>
       
      <Routes>
        <Route path='/' element={<Header/>}/>
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>}/>
        {/* <Route path='/cart' element={<Cart/>}/> */}
        <Route path='/product/:id' element={<Productdetail />} />
      </Routes>
     
     
      </BrowserRouter>
    </div>
    
  )
}

export default App