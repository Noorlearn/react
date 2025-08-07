import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { Children } from 'react'

export default function Header(props) {
    console.log(props);
  return (
    <div>
        {props.children}
    <h1> {props.details.name}</h1>
    <FontAwesomeIcon icon={faWhatsapp} className='text-danger'/>
    <FontAwesomeIcon icon={faPhone} className='text-danger'/>

    </div>
  )
}
