import React,{useState,useContext} from 'react'

import Input from '../../Shared/component/Input'

import {useForm} from '../../Shared/component/hooks/form-hook'

import {VALIDATOR_MINLENGTH,VALIDATOR_EMAIL,VALIDATOR_REQUIRE}  from '../../Shared/utils/validators'

import {AuthContext} from '../../Shared/Context/Auth-context'
import ErrorModal from '../../Shared/component/ErrorModal'
import LoadingSpinner from '../../Shared/component/LoadingSpinner'
import {useHttpClient} from '../../Shared/component/hooks/http-hook'
import ImageUpload from '../../Shared/component/ImageUpload'
const Auth=()=>{



    const {isLoading,error,sendRequest,clearError}=useHttpClient()

    const auth= useContext(AuthContext)


    const [isLoginMode,setIsLoginMode]= useState(true)

const authSubmitHandler= async event=>
{
    event.preventDefault()



if(isLoginMode){
 
        
       try{
        const responseData= await sendRequest(`${process.env.REACT_APP_BACKEND_URL}/users/login`,'POST', JSON.stringify({email:formState.inputs.email.value,
      password:formState.inputs.password.value}),{
    'Content-Type':'application/json'})
      


auth.login(responseData.userId,responseData.token)}
catch{

}



}




else{
    try{
         const formData=new FormData()
         formData.append('email',formState.inputs.email.value)
         formData.append('name',formState.inputs.name.value)
           formData.append('password',formState.inputs.password.value)
               formData.append('image',formState.inputs.image.value)
        const responseData= await sendRequest(`${process.env.REACT_APP_BACKEND_URL}/users/signup`,'POST',
            formData)

auth.login(responseData.userId,responseData.token)

}


  catch(err){

}


}




}



const [formState,inputHandler,setFormData]= useForm({
   
    email:{value:'',isValid:false},
    password:{value:'',isValid:false}
},false)


const switchModeHandler=()=>{

    if(!isLoginMode){

     setFormData({
        ...formState.inputs,
        name:undefined,
        image:undefined

     
    },formState.inputs.email.isValid && formState.inputs.password.isValid)


    }

    else{
        setFormData({
            ...formState.inputs,
            name:{
                value:'',
                isValid:false
            },
            image:{
                value:null,
                isValid:false
            }

        },false)

    }
    setIsLoginMode(prevMode=>!prevMode)
}

    return(<React.Fragment>
        <ErrorModal error={error} onClear={clearError}/>

        {isLoading && <LoadingSpinner asOverlay/>}
<form onSubmit={authSubmitHandler} >


{!isLoginMode && <Input validators={[VALIDATOR_REQUIRE()]} type='text' id='name' label='Your Name' element='input' onInput={inputHandler} errorText='please enter a name'/>
}

{!isLoginMode && <ImageUpload center id="image" onInput={inputHandler} errorText='please provide and image'/>}
<Input validators={[VALIDATOR_EMAIL()]} id='email' type='text' element='input' label='email' onInput={inputHandler} errorText='enter a valid email'/>
<Input validators={[VALIDATOR_MINLENGTH(6)]} id='password' type='password' element='input' label='password' onInput={inputHandler} errorText='password has to be minimumlength of 6'/>


   <button type="submit" disabled={!formState.isValid}>{isLoginMode?'LOGIN':'SIGN UP!!'}</button>
</form>

<button onClick={switchModeHandler}>SWITCH TO {!isLoginMode?'LOGIN':'SIGN UP!!'}</button>

</React.Fragment>
)
}

export default Auth