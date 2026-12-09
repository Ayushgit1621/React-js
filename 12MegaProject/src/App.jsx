import { useState , useEffect} from 'react'
import {useDispatch} from 'react-redux'
import authService from './appwrite/auth'
import {login,logout} from './store/authSlice'
import {Header,Footer} from './components'
import {Outlet} from 'react-router-dom'
import './App.css'

function App() {
  
  // A loading state is made to do conditional rendering while the system asks the server/DB for the requests (Eg: If data loaded it gets rendered and if not then loading icon)

  const [loading, setLoading]=useState(true)
  const dispatch=useDispatch()

  useEffect(()=>{
    authService.getCurrentUser()
    .then((userData=>{
      if(userData){
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    }
  ))
    .finally(()=>setLoading(false))
  },[])

  return !loading ?(
    <div className=' text-2xl text-black min-h-screen flex flex-col justify-between bg-gray-400'>TEST
      <Header/>
      <main className='my-auto'>
        TODO: {/* <Outlet/> */}
      </main>
      <Footer/>  
    </div>
  ):null
}

export default App
