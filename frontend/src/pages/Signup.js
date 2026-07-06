import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../utils';

function Signup() {
    const navigate = useNavigate();

    const [signupInfo, setSignupInfo] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setSignupInfo({
            ...signupInfo,
            [name]: value
        });
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        const { name, email, password } = signupInfo;

        if (!name || !email || !password) {
            return handleError("All fields are required");
        }

        try {
            const response = await fetch("http://localhost:8080/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(signupInfo)
            });

            const result = await response.json();

            if (result.success) {
                handleSuccess(result.message);

                setSignupInfo({
                    name: "",
                    email: "",
                    password: ""
                });

                setTimeout(() => {
                    navigate("/login");
                }, 1500);

            } else {
                handleError(result.message);
            }

        } catch (error) {
            console.log(error);
            handleError("Server Error");
        }
    };

    return (
        <div className="container">
            <h1>Signup</h1>

            <form onSubmit={handleSignup}>

                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={signupInfo.name}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={signupInfo.email}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={signupInfo.password}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">
                    Signup
                </button>

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </form>

            <ToastContainer />
        </div>
    );
}

export default Signup;