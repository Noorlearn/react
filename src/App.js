import logo from "./logo.svg";
import "./App.css";
import Header from "./Header";
import Footer from "./Footer";
import { Col, Container, Row, Button, Card } from "react-bootstrap";
import { blog } from "./Data/blog";
import { useState } from "react";


import FAQ from "./Faq";

function App() {
  let name = "Syed Noorullah";
  let details={email:"noorullah@gmail.com",phone:8897225631,name};
   
  let [count,setcount]=useState(1);
  
  
  let displayData=()=>{
    setcount(count+1);
  }

  let template='';
  let [pshow,setPshow]=useState(false);

  if(pshow){
    template=<>
          <Button variant="primary" size="sm" onClick={()=>setPshow(!pshow)}>Hide</Button>
          <h1>Hey, Noorullah</h1>

    </>
  }else{
    template=<Button variant="primary" size="sm" onClick={()=>setPshow(!pshow)}>Show</Button>

  }
let [pstatus,setPstatus]=useState(false);


  return (
    <div className="App">
      
      <Header details={details} cname="Google">
        <h1>Welcome to Header </h1>
      </Header>
      <div>{name}</div>
      <div className="row">
        {/* <Container fluid>
          <Container>
            <Row>
              <Col lg="3" md="6">
                <Card style={{ width: "18rem" }}>
                  <Card.Body>
                    <Card.Title>Card Title</Card.Title>
                    <Card.Text>
                      Some quick example text to build on the card title and
                      make up the bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col lg="3" md="6">
                <Card style={{ width: "18rem" }}>
                  <Card.Body>
                    <Card.Title>Card Title</Card.Title>
                    <Card.Text>
                      Some quick example text to build on the card title and
                      make up the bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col lg="3" md="6">
                <Card style={{ width: "18rem" }}>
                  <Card.Body>
                    <Card.Title>Card Title</Card.Title>
                    <Card.Text>
                      Some quick example text to build on the card title and
                      make up the bulk of the card's content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </Container> */}
        {/* <Container>
          <Row>
            {
              blog.map((v,i)=>{
                return(
                  <ProductItems pitems={v} key={i} />
                )
              })
            }
              
          </Row>
        </Container> */}
        
      

             
      </div>
      {count}
     
      <Button variant="primary" size="sm"  onClick={displayData}>Primary</Button>

      {template}<br/><br/>

      <input type={pstatus?'text':'password'}></input> 
      <Button variant="primary" size="sm"  onClick={()=>setPstatus(!pstatus)}>{pstatus?'Hide':'Show'}</Button>


        <FAQ/>

        

      <Footer />
    </div>
  );
}
export default App;




function ProductItems({pitems}) {
  return (
    <div className="col-lg-3 mb-4">
      <Card style={{ width: "18rem" }}>
                  <Card.Body>
                    <Card.Title>{pitems.title}</Card.Title>
                    <Card.Text>
                     {pitems.body}
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                  </Card.Body>
                </Card>
    </div>
  )
}

