import React from 'react'
import { useContext } from 'react'
import { LoginContext } from '../context/LoginContext'

function Profile() {
    const {name} =useContext(LoginContext)
  return (
    <div>
        <h2> Profile Page </h2>
        <h2> oii...  {name} </h2>
    </div>
  )
}

export default Profile