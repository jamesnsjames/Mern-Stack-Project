import React,{useEffect,useState,useContext} from 'react'
import {useParams,useHistory} from 'react-router-dom'
import Input from '../../Shared/component/Input'
import {VALIDATOR_REQUIRE, VALIDATOR_MINLENGTH} from  '../../Shared/utils/validators'
import {useForm} from '../../Shared/component/hooks/form-hook'
import {useHttpClient} from '../../Shared/component/hooks/http-hook'
import ErrorModal from '../../Shared/component/ErrorModal'
import LoadingSpinner from '../../Shared/component/LoadingSpinner'
import {AuthContext} from '../../Shared/Context/Auth-context'



const Updateplace=()=>{
    
    const history = useHistory()
    const auth = useContext(AuthContext)
   
    const {isLoading,error,sendRequest,clearError}=useHttpClient()
   
    const[loadedPlace,setLoadedPlace]=useState()
    const placeId= useParams().placeId





  const [formState,inputHandler,setFormData]= useForm({
    title: {value:'',
      isValid:false},
      
description:{value:'',
             isValid:false
}},false)

useEffect(()=>{

const fetchPlace=async()=>{
    try{
    const responseData= await sendRequest(`${process.env.REACT_APP_BACKEND_URL}/places/${placeId}`)
    setLoadedPlace(responseData.place)
    setFormData({
  title: {value:responseData.place.title,
      isValid:true},
      
description:{value:responseData.place.description,
             isValid:true
}



    },true)
    }
    catch(err){}
}

fetchPlace()

},[sendRequest,placeId,setFormData])



const placeUpdateSubmitHandler= async event =>{

event.preventDefault()
try{await sendRequest(`${process.env.REACT_APP_BACKEND_URL}/places/${placeId}`,'PATCH',JSON.stringify({
    title:formState.inputs.title.value,
    description:formState.inputs.description.value,

}),{'Content-Type':'application/json',
    Authorization:'Bearer '+auth.token
})

history.push('/'+auth.userId+'/places')
}
catch(err){}



}

   

  

 if(isLoading){
    return (<div className="center"><LoadingSpinner /></div>)
 }

 if(!loadedPlace && !error){
    return <h2>Could not find place</h2>
 }

    return(
       <React.Fragment>
       <ErrorModal error={error} onClear={clearError}/>
       {!isLoading && loadedPlace &&<form onSubmit={placeUpdateSubmitHandler}>
            <Input id='title' type='text' element='input' label='title'
            validators={[VALIDATOR_REQUIRE()]}
            errorText='please enter a valid input'
            onInput={inputHandler}
            initialValid={true}
            initialValue={loadedPlace.title}
            />

            <Input id='description' element='textarea' label='description'
            validators={[VALIDATOR_MINLENGTH(5)]}
            errorText='please enter a valid description (min. 5 characters)'
            onInput={inputHandler}
            initialValid={true}
            initialValue={loadedPlace.description}
            />
            <button type="submit" disabled={!formState.isValid}>UPDATE PLACE</button>
        </form>}
       </React.Fragment>
    )
}
export default Updateplace