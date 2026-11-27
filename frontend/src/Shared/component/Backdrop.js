import React from 'react'
import ReactDOM from 'react-dom'

const Backdrop = props =>
{
const content= <div onClick={props.onClick}></div>
return ReactDOM.createPortal(content,document.getElementById('backdrop-hook'))
}


export default Backdrop