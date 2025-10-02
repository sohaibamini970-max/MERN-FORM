import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom";
import {useParams} from 'react-router-dom';
import { useState,useEffect} from 'react';
import {Container,Row,Col } from 'react-bootstrap'
const Updateinfo = () => {
     const navigate = useNavigate();
    
        function back() {
            navigate(`/`);
        }

    const apiurl = "http://localhost:5000";
    const { id } = useParams();

    const [firstname,setfirstname] = useState("");
    const [lastname,setlastname] = useState("");
    const [rollno,setrollno] = useState("");
    const [department,setdepartment] = useState("");
    const [cgpa,setCgpa] = useState("");

    const handlesubmit = async (e) =>{
        e.preventDefault();
        const formdata = {firstname,lastname,rollno,department,cgpa};
        const res =  await fetch(`http://localhost:5000/update/${id}`,{
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formdata),
    })
    if (res.ok) {
        navigate('/');
    }
} 
    useEffect(() => {
        const getinfo = async () => {
            const res = await fetch(`${apiurl}/get/${id}`);
            const data = await res.json();
            setfirstname(data.firstname || "");
            setlastname(data.lastname || "");
            setrollno(data.rollno || "");
            setdepartment(data.department || "");
            setCgpa(data.cgpa || "");
        };
        getinfo();
    }, [id, apiurl]); 
    return (
        <>
        <div>
            <h1 className='text-center'>UPDATE INFO</h1>
        </div>
            <Container className='text-center mt-5'>
                <form onSubmit={handlesubmit} method="post" encType="multipart/form-data">
                <Row>
                    <Col>
                    <input className='bg-body-secondary mt-1' style={{height: "40px",border: "none"}}
                    type="text" size={60}
                    value={firstname}
                    onChange={(e) => setfirstname(e.target.value)}  />
                    </Col>
                </Row>
                <Row>
                    <Col>
                    <input className='bg-body-secondary mt-1' style={{ height: "40px", border: "none" }}
                     type="text" size={60}
                      value={lastname}
                      onChange={(e) => setlastname(e.target.value)} />
                    </Col>
                </Row>
                <Row>
                    <Col>
                    <input className='bg-body-secondary mt-1' style={{ height: "40px", border: "none" }}
                    type="text" size={60} value={rollno}
                   onChange={(e) => setrollno(e.target.value)} />
                    </Col>
                </Row>
                <Row>
                    <Col>
                    <input className='bg-body-secondary mt-1' style={{ height: "40px", border: "none" }}
                    type="text" size={60} value={department}
                    onChange={(e) => setdepartment(e.target.value)}  />
                    </Col>
                </Row>
                <Row>
                    <Col>
                    <input className='bg-body-secondary mt-1' style={{ height: "40px", border: "none" }}
                    type="text" size={60}
                    value={cgpa}
                    min={0}
                    max={4}
                    onChange={(e) => setCgpa(e.target.value)}   />
                    </Col>
                </Row>
                <Row>
                    <Col>
                 <input className='mt-1' style={{height: "40px",marginRight: '197px'}}  type="file" placeholder='Image'/>
                    </Col>
                </Row>
                    <Row class>
                    <Col>
                    <button type='submit' className='bg-primary fw-bold me-5 ' style={{borderRadius: '20px',width:"100px",height:"40px"}}>
                        Submit
                    </button>
                    <button onClick={back} className='bg-primary fw-bold ms-5 ' style={{borderRadius: '20px',width:"100px",height:"40px"}}>
                        Back
                    </button>
                    </Col>
                    
                </Row>
                </form>
            </Container>
        </>
    );
}

export default Updateinfo;