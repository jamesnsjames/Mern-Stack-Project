import React from 'react'
import RouterDOM from 'react-dom'
import {CSSTransition} from 'react-transition-group'
import Backdrop from '../../Shared/component/Backdrop'
const Modal= props =>{

return(
<React.Fragment>

{props.show && <Backdrop onClick = {props.onCancel}/>}
<CSSTransition in={props.show} mountOnEnter unmountOnExit timeout={200} classNames="modal">
    <Modaloverlay {...props}/>
</CSSTransition>

</React.Fragment>
)

}


const Modaloverlay=props=>{
 const content=(

<div className={`modal ${props.header}`}>

     <h1>{props.header}</h1>

<form onSubmit={props.onSubmit? props.onSubmit:event=>(event.preventDefault())}>

<div>
    {props.children}
</div>

<footer className={`modal ${props.footername}`}>

    {props.footer}
</footer>




</form>



</div>




 )


return RouterDOM.createPortal(content,document.getElementById('modal-hook'))





}




export default Modal