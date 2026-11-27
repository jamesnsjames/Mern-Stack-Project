import React,{useEffect,useState} from 'react'
import Placelist from '../components/Placelist'
import {useParams} from 'react-router-dom'
import {useHttpClient} from '../../Shared/component/hooks/http-hook'
import ErrorModal from '../../Shared/component/ErrorModal'
import LoadingSpinner from '../../Shared/component/LoadingSpinner'

const Userplace=props =>
{

const {isLoading,error,sendRequest,clearError}=useHttpClient()
const [loadedPlaces,setLoadedPlaces]=useState(false)
     const userId= useParams().userId



    useEffect(()=>{



          const fetchPlaces=async ()=>{

            try{

                const responseData= await sendRequest(`${process.env.REACT_APP_BACKEND_URL}/places/user/${userId}`)
                setLoadedPlaces(responseData.places)
            }
            catch(err){

            }
          
          }
    fetchPlaces()
    },[sendRequest,userId])


const placeDeletedHandler=deletedPlaceId=>{
setLoadedPlaces(prevPlaces=>prevPlaces.filter(place=>place.id !== deletedPlaceId))
}


return(
   <React.Fragment>

    <ErrorModal error={error} onClear={clearError}/>

    {isLoading && <div className='center'><LoadingSpinner/></div>}

    {!isLoading && loadedPlaces && <Placelist items={loadedPlaces} onDeletePlace={placeDeletedHandler}/>}

    </React.Fragment>


)



}


export default Userplace
