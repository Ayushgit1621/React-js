import React from 'react'
import { useParams } from 'react-router-dom'

// useParams is the method to fetch this userid

function User() {
    const {userid} = useParams()
  return (
    <div className='bg-gray-600 text-white text-3xl text-center justify-items-center p-4'>User {userid}
    <img 
                className="sm:w-96 w-48" 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Developer coding"
                />
    </div>
  )
}

export default User