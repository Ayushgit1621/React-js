import React from 'react'
import {Container,Logo,Logoutbtn} from "../index"
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'


function Header() {
    const authStatus=useSelector((state)=>state.auth.status)
    const navigate =useNavigate()

    const navItems=[
        {
            name:"Home",
            slug:"/",
            active:true
        },
        {
            name:"Signup",
            slug:"/signup",
            active:!authStatus,
        },
        {
            name:"Login",
            slug:"/login",
            active:!authStatus,
        },
        {
            name:"All Posts",
            slug:"/all-posts",
            active:authStatus,
        },
        {
            name:"Add Posts",
            slug:"/add-posts",
            active:authStatus,
        },
    ]

//If this type of navigation is made then an array is created and a loop is launched over thee nav-items

  return (
    <header className='py-3 shadow bg-gray-500'>
        <Container>
           <nav className='flex'> 
            <div className='mr-4'>
                <Link to='/'>
                <Logo width='70px'/>
                </Link>
            </div>
            <ul className='flex m;-auto'>
                {navItems.map((item)=>
                    item.active ?(
                        <li key={item.name}>
                            <button onClick={()=>navigate(item.slug)} className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounde-full'>{item.name}</button>
                            </li>
                        ): null
                    )}
                    {authStatus && (
                        <li>
                            <Logoutbtn/>
                        </li>
                    )}
                </ul>
            </nav> 
        </Container>
    </header>
  )
}

export default Header