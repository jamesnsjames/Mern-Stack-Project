import React from 'react'
import Placeitem from './Placeitem'
import {Link} from 'react-router-dom'


const Placelist=props=>
{
if(props.items.length===0){
    return(
        <div>
            <h2>No places found!add one ?</h2>
          <Link to ='/Newplace/new'><button>ADD PLACE</button></Link>  
        </div>
    )
}

return(

    <ul>
{props.items.map(

    place => {



    return (

     <Placeitem id={place.id} key={place.id} name={place.title} description={place.description} location={place.location} address={place.address} creator={place.creator} image={place.image} onDelete={props.onDeletePlace}/>


    )


         


    }



    )}









</ul>

)






}


export default Placelist