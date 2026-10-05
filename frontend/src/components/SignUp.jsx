import React from 'react'
import '../style/addtask.css'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
    
    const [userData, setUserData] = useState();

    const handleSignUp = async ()=>{
      console.log(userData);
        let result = await fetch('http://localhost:3200/signup',{
            method:'Post',
            body:JSON.stringify(userData),
            headers:{
                'Content-Type':'Application/Json'
            }
        })

        result=await result.json();
        if(result){
           console.log(result);
           document.cookie = "token="+result.token
        }
    }
    


  return (
    <div className="container">
      <h1>Sign up</h1>
        <label htmlFor="">Name</label>
        <input onChange={(event)=>setUserData({...userData, name:event.target.value})} type="text" name="name" placeholder="Enter User Name" />

        <label htmlFor="">Email</label>
         <input onChange={(event)=>setUserData({...userData, email:event.target.value})} type="text" name="email" placeholder="Enter Email" />

         <label htmlFor="">Password</label>
         <input onChange={(event)=>setUserData({...userData, password:event.target.value})} type="text" name="password" placeholder="Enter password" />

        <button onClick={handleSignUp} className="submit">Sign Up</button>
        <Link className='link' to="/login">Login</Link>
    </div>
  )
}

export default SignUp
