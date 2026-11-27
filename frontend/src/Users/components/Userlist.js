import React from 'react'
import Useritem from './Useritem'


const Userlist= props =>{



return(


<ul>

{props.list.map(
    user=> {
         console.log(user)
        
        
        return(<Useritem key={user.id} id={user.id} name={user.name}  placeCount={user.places.length} image={user.image} />

)
}




)



}


</ul>



)


}

export default Userlist