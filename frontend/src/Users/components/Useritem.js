import React from 'react'
import {Link} from 'react-router-dom'



const Useritem=props =>{


return (
<li>
    <Link to={`/${props.id}/places`}>
<div>

<div>

    <img src={`${process.env.REACT_APP_ASSET_URL}/${props.image}`} alt="person"></img>

</div> 

<h1>{props.name} </h1>


<h2>Locations {props.placeCount} </h2>






</div>
</Link>
</li>
)
}

export default Useritem