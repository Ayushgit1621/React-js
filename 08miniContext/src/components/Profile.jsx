import React, {useContext} from 'react'
import UserContext from '../context/UserContext'

function Profile() {
    const {user}= useContext(UserContext)  /*we kept user bcz we dont need the method but the data to obtain  */
    
    if(!user) return <div>please login !!</div>

    return <div>Welcome {user.username}</div>
}

export default Profile