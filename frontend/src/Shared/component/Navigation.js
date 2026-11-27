import React,{useState} from 'react'
import {Link} from 'react-router-dom'
import Header from './Header'
import Navlinks from './Navlinks'
import Sidedrawer from './Sidedrawer'
import Backdrop from './Backdrop'



const Navigation = props =>{




const [drawerstate,changestate] = useState(false)

const openDrawer=()=>
{


changestate(true)

}

const closeDrawer=()=>{
    changestate(false)
}


return (
<React.Fragment>
{drawerstate && <Backdrop onClick={closeDrawer}/>}
<Sidedrawer show={drawerstate} onClick={closeDrawer}>

<nav> <Navlinks/> </nav>


</Sidedrawer>


<Header>

<button onClick={openDrawer}>


    <span/>
    <span/>
    <span/>

</button>

<Link to='/'><h1> your links</h1></Link>

<Navlinks/>

</Header>
</React.Fragment>)

}

export default Navigation