import React,{useState,useContext} from 'react'
import Modal from '../../Newplaces/components/Modal'
import Map from '../../Shared/component/Map'
import {Link} from 'react-router-dom'
import {AuthContext} from '../../Shared/Context/Auth-context'
import {useHttpClient} from '../../Shared/component/hooks/http-hook'
import ErrorModal from '../../Shared/component/ErrorModal'
import LoadingSpinner from '../../Shared/component/LoadingSpinner'


const Placeitem=props=>
{
    const {isLoading, error, sendRequest,clearError}=useHttpClient()
    const auth= useContext(AuthContext)
const [showMap,setShowmap]=useState(false)


const openMaphandler=()=> setShowmap(true)

const closeMaphandler=()=>setShowmap(false)

const [showConfirmModal,setShowConfirmModal]=useState(false)


const showDeleteWarningHandler =()=>setShowConfirmModal(true)


const cancelDeleteWarningHandler=()=>setShowConfirmModal(false)


const confirmDeleteHandler = async ()=>{


    setShowConfirmModal(false)
try{await sendRequest(`${process.env.REACT_APP_BACKEND_URL}/places/${props.id}`,'DELETE',null,{Authorization:'Bearer '+auth.token})
props.onDelete(props.id)}
catch(err){}


}
return(
<React.Fragment>
<ErrorModal error={error} onClear={clearError}/>

<Modal show={showMap} onCancel={closeMaphandler} header={props.address} footer = {<button  onClick={closeMaphandler}>CLOSE</button>}>
<div className='map-container'>
    <Map center={props.location} zoom={16}/>
</div>
</Modal>
<Modal show={showConfirmModal} onCancel={cancelDeleteWarningHandler} header="Are you sure" footername="place-item"
footer={
    <React.Fragment>
        <button onClick={confirmDeleteHandler}  >delete</button>
        <button  onClick={cancelDeleteWarningHandler}>cancel</button>
    </React.Fragment>
}>
    <p>Are you sure you want to delete? It cannot be undone.</p>
</Modal>
<li>
<div>
{isLoading && <LoadingSpinner asOverlay/>}
   <h1> name: {props.name}</h1>
    <img src={`${process.env.REACT_APP_ASSET_URL}/${props.image}`} alt={props.name}/>

    <h1>{props.description}</h1>

    

</div>

<div>address: {props.address} </div>

<div className="place_item actions">

<button onClick={openMaphandler}>VIEW ON MAP</button>

{auth.userId=== props.creator &&
(<Link to={`/Newplace/${props.id}`}><button>EDIT</button></Link>)}
{auth.userId=== props.creator &&(<button onClick={showDeleteWarningHandler}>DELETE</button>)}
</div>
</li>

</React.Fragment>

)
}


export default Placeitem