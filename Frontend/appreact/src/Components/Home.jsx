import React from 'react'
import { useNavigate } from "react-router-dom";
import { useState,useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Container,Row,Col } from 'react-bootstrap'

function Home() {
    const navigate = useNavigate();

    function Viewinfo(id) {
        navigate(`/viewinfo/${id}`);
    }
    function Updateinfo(id) {
        navigate(`/updateinfo/${id}`);
    }

    const apiurl = "http://localhost:5000";
    const [data,setdata] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    async function getinfo(pageNumber = 1, limit = 5) {
        try {
            const res = await fetch(`${apiurl}/api/data?page=${pageNumber}&limit=${limit}`);
            const resjson = await res.json();
            setdata(resjson.data || []);
            setTotalPages(resjson.totalPages);
            setCurrentPage(resjson.currentPage);
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    }
    useEffect(() => {
        getinfo();
    }, []);
    async function deleteinfo(id){
        await fetch(`${apiurl}/delete/${id}`,{
            method: "DELETE"
        })
        getinfo();
    } 
    return (
        <>
          <Container>
            <div>
                <h1>STUDENT INFO</h1>
            </div>
                <Row className='bg-black text-white align-items-center mt-3' style={{height: '40px',width: "1000px"}}>
                <Col xs="1" sm="1" md="1" className='fw-bold'>
                PROFILE
                </Col>
                <Col xs="2" sm="2" md="2" className='fw-bold'>
                FIRST NAME
                </Col>
                <Col xs="2" sm="2" md="2" className='fw-bold'>
                LAST NAME
                </Col>
                <Col xs="2" sm="2" md="2" className='fw-bold'>
                ROLL NO
                </Col>
                <Col xs="2" sm="2" md="2" className='fw-bold'>
                DEPARTMENT
                </Col>
                <Col xs="1" sm="1" md="1" className='fw-bold'>
                CGPA
                </Col>
                <Col xs="2" sm="2" md="2" className='d-flex justify-content-center'>
                        <a href="/Addinfo" className='bg-warning text-white text-center fw-bold' style={{ width: "100px",textDecoration: "none" }}>ADD</a>
                </Col>

            </Row>
        </Container>  
        <Container>
            {data.map((data)=>(
                <Row key={data._id} className='bg-body-secondary align-items-center mt-1' style={{ height: '60px', width: "1000px" }}>
                    <Col xs="1" sm="1" md="1" className='fw-bold'>
                        <img src={`${apiurl}/downloads/${data.filename}`} alt='' width={50} height={50} className='rounded-circle' />
                    </Col>
                    <Col xs="2" sm="2" md="2" className='fw-bold'>
                        {data.firstname}
                    </Col>
                    <Col xs="2" sm="2" md="2" className='fw-bold'>
                        {data.lastname}
                    </Col>
                    <Col xs="2" sm="2" md="2" className='fw-bold'>
                        {data.rollno}
                    </Col>
                    <Col xs="2" sm="2" md="2" className='fw-bold'>
                        {data.department}
                    </Col>
                    <Col xs="1" sm="1" md="1" className='fw-bold'>
                        {data.cgpa}
                    </Col>
                    <Col xs="2" sm="2" md="2" className='d-flex justify-content-center'>
                        <button onClick={() => Viewinfo(data._id)} className='bg-success fw-bold'>VIEW</button>
                        <button onClick={() => deleteinfo(data._id)} className='bg-danger fw-bold'>DEL</button>
                        <button onClick={() => Updateinfo(data._id)} className='bg-warning fw-bold'>UPD</button>
                    </Col>
                </Row>
                ))}
        </Container>
        
        <Container className='mt-2'>
            <nav aria-label="Page navigation">
                <ul className="pagination">
                    {/* Previous Button */}
                    <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                        <button
                            className="page-link"
                            onClick={() => getinfo(currentPage - 1)}
                        >
                            Previous
                        </button>
                    </li>

                    {/* Page Numbers */}
                    {Array.from({ length: totalPages }, (_, i) => (
                        <li
                        key={i}
                            className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                        >
                            <button
                                className="page-link"
                                onClick={() => getinfo(i + 1)}
                                >
                                {i + 1}
                            </button>
                        </li>
                    ))}

                    {/* Next Button */}
                    <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                        <button
                            className="page-link"
                            onClick={() => getinfo(currentPage + 1)}
                            >
                            Next
                        </button>
                    </li>
                </ul>
            </nav>
        </Container>

        </>
    )
}
export default Home

