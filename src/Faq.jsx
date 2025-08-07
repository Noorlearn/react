import React, { useState } from 'react';
import './FAQ.css'; // Import the CSS file
import { faQ } from '@fortawesome/free-solid-svg-icons';
import { faqs } from './Data/faqs';
import { Col, Container, Row, Button, Card } from "react-bootstrap";
import toast, { Toaster } from 'react-hot-toast';


const notify=()=>{
  toast.success("Successfully Registered.")
}
export default function Faqs() {
let [currentId,setCurrentId]=useState(faqs[0].id);
let items=faqs.map((itemsData,i)=>{
    let itemDetails={
        itemsData, 
        currentId,
        setCurrentId
    }
    return(
  
        <FaqItem itemDetails={itemDetails} key={i}/>
    )
})
  

  return (
    <div className="faq-container">
      <h1 className="faq-title">Frequently Asked Questions</h1>
      <div className="faq-list">
        {items}
      </div>
      <Button variant="primary" size="sm"  onClick={notify}>Save</Button>
      
      <Toaster/>
      
    </div>
  );
}

function FaqItem({itemDetails}){
    const { itemsData, currentId, setCurrentId } = itemDetails;
    const isOpen = currentId === itemsData.id;


    return(
        <div className="faq-item">
        <button
          className="faq-question"
          onClick={() => setCurrentId(isOpen ? null : itemsData.id)}
        >
          <span>{itemsData.question}</span>
        </button>
  
        {/* Always rendered, but CSS controls visibility and animation */}
        <div className={`faq-answer-wrapper ${isOpen ? 'open' : ''}`}>
          <p className="faq-answer">{itemsData.answer}</p>
        </div>
      </div>
    )
}
