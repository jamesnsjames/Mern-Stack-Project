import React,{useContext} from 'react'
import {NavLink} from 'react-router-dom'
import {AuthContext} from '../../Shared/Context/Auth-context'
const Navlinks= props =>
{
const auth = useContext(AuthContext)

return (
<ul>
    <NavLink to='/' exact><li>Users</li></NavLink>
  { auth.isLoggedIn &&  (<NavLink to={`${auth.userId}/places`} ><li>places</li></NavLink>)}
   { auth.isLoggedIn && (<NavLink to='/Newplace/new' ><li>add a place</li></NavLink>)}
      {!auth.isLoggedIn &&( <NavLink to='/Auth' ><li>Authenticate</li></NavLink>)}
      {auth.isLoggedIn && (<li><button onClick={auth.logout}>LOGOUT</button></li>)}
</ul>



)


}



export default Navlinks