// Login.jsx
import { useEffect } from "react";

export default function Login() {
    useEffect(() => {
        window.location.href = "http://localhost:5000/auth/google";
    }, []);

    return <p>Redirecting to Google...</p>;
}
