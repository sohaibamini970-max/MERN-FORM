import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState,useEffect } from 'react';
import {Container,Row,Col } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';


const Addinfo = () => {
    const [csrftoken,setcsrfToken] = useState("");

    useEffect(() => {
        const getToken = async () => {
            const csrfdata = await fetch("http://localhost:5000/csrftoken",{
                credentials: "include",
            });
            const csrfjson = await csrfdata.json();
            setcsrfToken(csrfjson.csrfToken);
        };
        getToken();
    }, []);

    const navigate = useNavigate();
   const handlesubmit = async (e)=>{
   e.preventDefault();
       let formdata = new FormData(e.target);
       const res =  await fetch("http://localhost:5000/add",{
           method: "post",
           credentials: "include",
           headers: {
               "X-CSRF-Token": csrftoken,
           },
           body: formdata
        });
        if (res.ok) {
            navigate('/');
        }
}

    return (
        <>
        <div>
            <h1 className='text-center'>ADD INFO</h1>
        </div>
            <Container className='text-center mt-5'>
                <form onSubmit={handlesubmit} method="post" encType="multipart/form-data">
                    <input type="hidden" name="_csrf" value={csrftoken} />
                <Row>
                    <Col>
                    <input className='bg-body-secondary mt-1' style={{height:"40px",border: "none"}} name='firstname'  type="text" size={60} placeholder='First Name' required/>
                    </Col>
                </Row>
                <Row>
                    <Col>
                 <input className='bg-body-secondary mt-1' style={{height: "40px",border: "none"}} name='lastname' type="text" size={60} placeholder='Last Name' required/>
                    </Col>
                </Row>
                <Row>
                    <Col>
                 <input className='bg-body-secondary mt-1' style={{ width:'490px', height: "40px",border: "none"}} name='rollno' type="number" size={60} placeholder='Roll Number' required/>
                    </Col>
                </Row>
                <Row>
                    <Col>
                 <input className='bg-body-secondary mt-1' style={{height: "40px",border: "none"}} name='department' type="text" size={60} placeholder='Department' required/>
                    </Col>
                </Row>
                <Row>
                    <Col>
                 <input className='bg-body-secondary mt-1' style={{width:"490px",height: "40px",border: "none"}} name='cgpa' type="number" min={0} max={4} step={0.01} size={60} placeholder='CGPA'  required/>
                    </Col>
                </Row>
                <Row>
                    <Col>
                 <input className='mt-1' style={{height: "40px",marginRight: '197px'}} name='filename'  type="file" placeholder='Image' required/>
                    </Col>
                </Row>
                    <Row>
                    <Col>
                    <button type='submit' className='bg-primary fw-bold  ' style={{borderRadius: '20px',width:"100px",height:"40px"}}>
                        Submit
                    </button>
                    </Col>
                </Row>
                </form>
            </Container>
        </>
    );
}

export default Addinfo;
