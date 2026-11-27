import React,{useContext} from 'react'
import Input from '../../Shared/component/Input'
import {VALIDATOR_REQUIRE,VALIDATOR_MINLENGTH} from '../../Shared/utils/validators'
import {useHttpClient} from '../../Shared/component/hooks/http-hook'
import {useForm} from '../../Shared/component/hooks/form-hook'
import {AuthContext} from '../../Shared/Context/Auth-context'
import ErrorModal from '../../Shared/component/ErrorModal'
import LoadingSpinner from '../../Shared/component/LoadingSpinner'
import ImageUpload from '../../Shared/component/ImageUpload'
import {useHistory} from 'react-router-dom'
const Newplace= ()=>{
  const auth= useContext(AuthContext)
 const {isLoading, error, sendRequest,clearError}=useHttpClient()

  const [formState,inputHandler]=useForm(
    {

  title:{
    value:'',
    isValid:false
  },
  description:{
    value:'',
    isValid:false

  }

  ,address:{
    value:'',
    isValid:false
  },
  image:{
  value:null,
  isValid:false

  }

  } ,false)


  const history= useHistory()
  
    const placeSubmitHandler=async event =>
   {
    event.preventDefault()

    try{
      const formData= new FormData()

        formData.append('title',formState.inputs.title.value)
        formData.append('description',formState.inputs.description.value)
        formData.append('address',formState.inputs.address.value)
        formData.append('image',formState.inputs.image.value)

    await sendRequest(`${process.env.REACT_APP_BACKEND_URL}/places`,'POST',formData,{
      Authorization:'Bearer '+auth.token
    })
  

    history.push('/')
  }
     catch(err){

     }
   }
  

    return <React.Fragment>
      <ErrorModal error={error} onClear={clearError}/>
      <form className="place-form" onSubmit={placeSubmitHandler}>
        {isLoading && <LoadingSpinner asOverlay/>}
        <Input id="title" element="input" type="text" label="Title"
         validators={[VALIDATOR_REQUIRE()]}
        errorText="please enter a valid title" 
        onInput={inputHandler}/>

         <Input id="description" element="textarea" type="text" label="description"
         validators={[VALIDATOR_MINLENGTH(5)]}
        errorText="please enter a valid description with atleast 5 characters" 
        onInput={inputHandler}/>
 
      <Input id="address" element="input" type="text" label="Address"
         validators={[VALIDATOR_REQUIRE()]}
        errorText="please enter a valid address" 
        onInput={inputHandler}/>
         
         <ImageUpload  id='image' onInput={inputHandler} errorText='please provide and image'/>

        <button type='submit' disabled={!formState.isValid}>ADD PLACE</button>

    </form>
    </React.Fragment>
}



export default Newplace