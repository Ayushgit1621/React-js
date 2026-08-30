import React, { useEffect, useState } from 'react'
import Gitpic from '../../assets/Gitprof.png'
import { useLoaderData } from 'react-router-dom'
function Github() {

    const data = useLoaderData()

    // const [data, setData] = useState([])
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/Ayushgit1621')
    //     .then(response=>response.json())
    //     .then (data=>{
    //         console.log(data);
    //         setData(data)
    //     })
    // },[])
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl text-block'>
        Github Followers: {data.followers} <br/><br/>
        <div className='flex justify-center items-center gap-6' >
            <img src={data.avatar_url} alt="Gitpic" height={300} width={200} className='rounded-lg' /> 
            <img src={Gitpic} alt="GitProfpic" height={300} width={500} className='rounded-lg' /> 
        </div>

    </div>

  )
}

export default Github

export const githubInfoLoader = async ()=>{
   const response = await fetch('https://api.github.com/users/Ayushgit1621')
   return response.json();

}