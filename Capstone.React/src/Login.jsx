//create login page with username and password fields and a login button
import React, { useState } from 'react';
import './Login.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleLogin = async () => {

        try {

            const response = await axios.get(
                'https://localhost:5193/api/ITSRPAPI/Authenticate',
                {
                    params: {
                        UserName: username,
                        Password: password
                    },
                    withCredentials: true
                }
            );

            console.log('Login successful:', response.data);


            // User
            if (response.data.roleId === "1") {

                navigate('/view-service-requests', {
                    state: {
                        userName: response.data.userName
                    }
                });

            }

            // Admin
            else if (response.data.roleId === "2") {

                navigate('/admin-view-service-requests', {
                    state: {
                        userName: response.data.userName
                    }
                });

            }

        }
        catch (error) {

            if (error.response) {

                console.log(
                    'Login failed:',
                    error.response.data
                );

            }
            else {

                console.log(
                    'Error:',
                    error.message
                );

            }

        }

    };


    return (

        <div className="login-container">

            <h2>
                USER LOGIN
            </h2>

            <div className="form-group">

                <table>

                    <tbody>

                        <tr>

                            <td>
                                <label htmlFor="username">
                                    Username:
                                </label>
                            </td>

                            <td>

                                <input
                                    type="text"
                                    id="username"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                />

                            </td>

                        </tr>


                        <tr>

                            <td>
                                <label htmlFor="password">
                                    Password:
                                </label>
                            </td>

                            <td>

                                <input
                                    type="password"
                                    id="password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />

                            </td>

                        </tr>


                        <tr>

                            <td colSpan="2">

                                <button onClick={handleLogin}>
                                    Login
                                </button>

                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Login;