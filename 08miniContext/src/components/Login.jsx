import React, {useState, useContext} from 'react'
import UserContext from '../context/UserContext'
function Login() {
        const [username, setUsername] = useState('')
        const [password, setPassword] = useState('')

        const {setUser}= useContext(UserContext) 
        /* It is used if we need to add a data to the value of user */

        const handleSubmit =(e)=>{
            e.preventDefault() /*Bcz on submit by default it does send the value thru url or by post method  */
            setUser({username,password}) /*Data is sent */
        }
    
  return (
    <div>
        <h2>Login</h2>

        <input type="text"
        value={username}
        onChange={(e)=>setUsername(e.target.value)} placeholder ='username' />
        {"   "}
        <input type="text"
        value={password}
        onChange={(e)=>setPassword(e.target.value)} placeholder ='password' />

        <button onClick={handleSubmit}>Submit</button>
    </div>
    
  )
}

export default Login