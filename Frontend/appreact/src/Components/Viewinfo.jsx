import React,{useRef} from 'react';
import { useParams,useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import {Container,Row,Col } from 'react-bootstrap'
import { useReactToPrint } from "react-to-print";


const Viewinfo = () => {
    const navigate = useNavigate();
        
    function back() {
        navigate(`/`);
    }
    const apiurl = "http://localhost:5000";
    const { id } = useParams();
    const [info, setInfo] = useState([]);

    const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "Student-Info", // PDF file title
  });

    
    async function getinfo(){
        const res = await fetch(`${apiurl}/get/${id}`);
        const resjson = await res.json();
        setInfo(resjson);
    }
    useEffect(()=>{
        getinfo();
    });
    
    return (
        <>
        <div>
            <h1 className='text-center'>VIEW INFO</h1>
        </div>
            <Container className='mt-2'>
                <Row>
                    <Col>
                    First Name <br/>
                    <label className='fw-bold bg-body-secondary mt-1 align-content-center' style={{height:"40px",width:"300px"}} >{info.firstname}</label>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        Last Name <br />
                        <label className='fw-bold bg-body-secondary mt-1 align-content-center' style={{ height: "40px", width: "300px" }} >{info.lastname}</label>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        Roll No <br />
                        <label className='fw-bold bg-body-secondary mt-1 align-content-center' style={{ height: "40px", width: "300px" }} >{info.rollno}</label>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        Department <br />
                        <label className='fw-bold bg-body-secondary mt-1 align-content-center' style={{ height: "40px", width: "300px" }} >{info.department}</label>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        CGPA<br />
                        <label className='fw-bold bg-body-secondary mt-1 align-content-center' style={{ height: "40px", width: "300px" }} >{info.cgpa}</label>
                    </Col>
                </Row>
                <Row className='text-center'>
                    <Col lg="4">
                        <button className='bg-primary fw-bold mt-3' style={{borderRadius: "20px",height:"40px",width:"100px"}} onClick={back} >Back</button>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <img style={{marginLeft: "500px",marginTop:"-450px"}} src={`${apiurl}/downloads/${info.filename}`} alt='' width={250} height={250} className='rounded-circle' />
                    </Col>
                </Row>
            </Container>
            <Container>
            <Row>
                <Col>
  <button onClick={handlePrint}>Download</button>

                </Col>
            </Row>
            </Container>
        </>
    );
}

export default Viewinfo;