import React, { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container} from 'react-bootstrap'

function ProtectedRoute({ children }) {
    function login() {
        window.location.href = "http://localhost:5000/auth/google"
    }
    const [isAuth, setIsAuth] = useState(null);

    useEffect(() => {
        fetch("http://localhost:5000/api/protected", {
            credentials: "include",
        })
            .then(res => res.status === 200 ? res.json() : Promise.reject())
            .then(() => setIsAuth(true))
            .catch(() => setIsAuth(false));
    }, []);

    if (isAuth === null) return <p>Loading...</p>;
    if (!isAuth) {
        // ✅ Instead of auto-redirect loop, show login button
        return (
            <div>
                <Container className="text-center">

                    <img
                        src="https://storage.googleapis.com/gd-prod/images/a910d418-7123-4bc4-aa3b-ef7e25e74ae6.60c498c559810aa0.webp"
                        alt="App Logo"
                        width="150" // you can change size
                        height="auto"
                    />

                <h2>Please sign in</h2>
                    <button className="btn btn-primary" style={{borderRadius: "5px"}} onClick={login} >Sign in</button>

                </Container>
            </div>
        );
    }

    return children;
}


export default ProtectedRoute;
