import React, {useEffect, useState} from 'react'
import {useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom'

export default function Protected({children, authentication=true}) {

    const navigate=useNavigate()
    const [loader, setLoader] =useState(true) 
    const authStatus=useSelector(state=>state.auth.status)
    useEffect(()=>{
        if(authentication && authStatus!==authentication){
            navigate("/login")
        }
        else if(!authentication && authStatus !==authentication){
            navigate("/")
        }
        setLoader(false)
    },[authStatus, navigate,authentication])
    // This tells us that on what page we do have to visit (login,home,etc.)
  return loader?<h1>Loading...</h1>:<>{children}</>
}



// This is the mechanism, how the pages and routes are protected or the security is provided 

// Hence we make a protected container to just make it work that how does the auth work 