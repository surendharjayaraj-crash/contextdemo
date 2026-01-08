import React, { useState } from 'react'
import { useContext } from 'react'
import { LoginContext } from '../context/LoginContext'

function Login() {
    const{name,setName,pwd,setPwd,setProfileInfo}=useContext(LoginContext)
    // const [name,setName]=useState('')
    // const [pwd,setPwd]=useState('')
    // const [profileinfo,setProfileInfo]=useState(false)
    const [error,setError]=useState('')
      const show=()=>{
        if(name==="surendharj" && pwd==='0708')
        {
           setProfileInfo(true)
           setError("")      
          }    
        else
           setError("Invalid user")          
          //  setProfileInfo(false)

      }
  return (
    <div>
        <input type='text'  onChange={(e)=>setName(e.target.value)} placeholder='Enter Name'></input> <br></br>
        <input type='password' onChange={(e)=>setPwd(e.target.value)} placeholder='Enter Password'></input> <br></br>
<input type="button" onClick={()=>show()} value="Login"></input>
        <br></br>
{error && <h1 color='red'>{error}</h1>}        
        {/* {profileinfo === false && <font color='red'>invalid</font>} */}
    </div>
  )
}

export default Login