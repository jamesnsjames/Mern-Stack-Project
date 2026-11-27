import React,{Suspense} from 'react';
import Navigation from './Shared/component/Navigation'
import LoadingSpinner from './Shared/component/LoadingSpinner'

import {BrowserRouter as Router , Route,Redirect,Switch} from 'react-router-dom'

import {AuthContext} from './Shared/Context/Auth-context'
import {useAuth} from './Shared/component/hooks/auth-hook'

const Users = React.lazy(()=>import('./Users/pages/Users'))
const Newplace = React.lazy(()=>import('./Newplaces/pages/Newplace'))
const Updateplace = React.lazy(()=>import('./Newplaces/pages/Updateplace'))
const Userplace = React.lazy(()=>import('./Newplaces/pages/Userplace'))
const Auth = React.lazy(()=>import('./Users/pages/Auth'))



const App =()=> {


const {token,login,logout,userId}=useAuth()
  
  let routes

  if(token){
    routes=(<Switch>
    <Route path='/' exact={true}><Users/></Route>
     <Route path='/:userId/places' exact><Userplace/></Route>
     <Route path='/Newplace/new'><Newplace/></Route>

  <Route path='/Newplace/:placeId'><Updateplace/></Route>
    <Redirect to='/'/>
     </Switch>)
  }
else{
  routes=(<Switch>
    <Route path='/' exact={true}><Users/></Route>
     <Route path='/:userId/places' exact><Userplace/></Route>
     <Route path='/Auth'><Auth/></Route>
     <Redirect to='/Auth'></Redirect>
     </Switch>
  )
}

  return(
  <AuthContext.Provider value={{isLoggedIn:!!token,token:token,login:login,userId:userId,logout:logout}}>
  
  <Router>
    <Navigation/>

  
 <Suspense fallback={<div className="center"><LoadingSpinner/></div>}>
   {routes}
 </Suspense>


  </Router>

  </AuthContext.Provider>)
}

export default App;
