import React,{useEffect,useState} from 'react'

import Userlist from '../components/Userlist'
import ErrorModal from '../../Shared/component/ErrorModal'
import LoadingSpinner from '../../Shared/component/LoadingSpinner'
import {useHttpClient} from '../../Shared/component/hooks/http-hook'
const Users= ()=>{

const {isLoading,error,sendRequest,clearError}=useHttpClient()
const [loadedUsers,setLoadedUsers]= useState()
useEffect(()=>{
  const fetchUsers= async ()=>{
   

    try{
     const responseData= await sendRequest(`${process.env.REACT_APP_BACKEND_URL}/users`)
  
  setLoadedUsers(responseData.users)
  
    }
    catch(err){
    }
  
}
fetchUsers()
},[sendRequest])


    return (
      
      <React.Fragment> 
     <ErrorModal onClear={clearError} error={error}/>

     {isLoading && <div className ='center'><LoadingSpinner/></div>}
      {!isLoading &&loadedUsers && <Userlist list={loadedUsers}/>}



      </React.Fragment>
      
      





    )
}



export default Users