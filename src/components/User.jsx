import React from 'react'
import { useState } from 'react'

export default function User() {
    const [userState,setUserState]=useState({name:"Ravi"})
  return (
    <div> 
        User {userState.name}

    </div>
  )
}
