import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../utils';

function Login() {

    const [loginInfo, setLoginInfo] = useState({
        email: '',
        password: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setLoginInfo({
            ...loginInfo,
            [name]: value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        const { email, password } = loginInfo;

        if (!email || !password) {
            return handleError('Email and Password are required');
        }

        try {

            const response = await fetch("http://localhost:8080/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginInfo)
            });

            const result = await response.json();

            const { success, message, jwtToken, name } = result;

            if (success) {

                handleSuccess(message);

                localStorage.setItem("token", jwtToken);
                localStorage.setItem("loggedInUser", name);

                setTimeout(() => {
                    navigate("/home");
                }, 1000);

            } else {
                handleError(message);
            }

        } catch (err) {
            console.log(err);
            handleError("Server Error");
        }
    };

    return (
        <div className="container">
            <h1>Login</h1>

            <form onSubmit={handleLogin}>

                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={loginInfo.email}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={loginInfo.password}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">Login</button>

                <p>
                    Don't have an account?
                    <Link to="/signup"> Signup</Link>
                </p>

            </form>

            <ToastContainer />
        </div>
    );
}

export default Login;