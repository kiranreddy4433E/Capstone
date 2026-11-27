import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './ViewServiceRequests.css';

function ViewServiceRequests() {

    const [request, setRequest] = useState([]);
    const location = useLocation();
    const navigate = useNavigate();

    const userName = location.state?.userName;


    useEffect(() => {

        const getRequests = async () => {

            try {

                const response = await axios.get(
                    'https://localhost:5193/api/ITSRPAPI/GetRequestBySP',
                    {
                        withCredentials: true
                    }
                );

                console.log("API Response:", response.data);

                setRequest(response.data);

            }
            catch (error) {

                console.error("API Error:", error);

            }

        };

        getRequests();

    }, []);


    const handleLogout = async () => {

        try {

            const response = await axios.get(
                'https://localhost:5193/api/ITSRPAPI/Logout',
                {
                    withCredentials: true
                }
            );

            console.log("Logout Response:", response.data);

            navigate('/');

        }
        catch (error) {

            console.error("Logout Error:", error);

            navigate('/');

        }

    };


    return (

        <div>

            {/* Navigation */}

            <div className="vsr-nav">

                <h1>
                    Your One Stop Web Site For All Service Requests!
                </h1>

            </div>


            {/* Logout */}

            <div className="vsr-Logout">

                <a
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        handleLogout();
                    }}
                >
                    Logout
                </a>

            </div>


            {/* Main Content */}

            <div className="vsr-Name">

                <h1>
                    Welcome {userName}
                </h1>


                <h2>

                    <Link
                        to="/Raise-Request"
                        state={{
                            userName: userName
                        }}
                    >
                        Raise New Request
                    </Link>

                </h2>


                {request.length === 0 ? (

                    <p>
                        No service requests found.
                    </p>

                ) : (

                    <table className="vsr">

                        <thead>

                            <tr>

                                <th>
                                    Request ID
                                </th>

                                <th>
                                    Description
                                </th>

                                <th>
                                    Raised By
                                </th>

                                <th>
                                    Creation Date
                                </th>

                                <th>
                                    Request Status
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {request.map((item) => (

                                <tr key={item.requestId}>

                                    <td>
                                        {item.requestId}
                                    </td>

                                    <td>
                                        {item.description}
                                    </td>

                                    <td>
                                        {item.raisedBy}
                                    </td>

                                    <td>
                                        {item.raisedOn}
                                    </td>

                                    <td>

                                        {item.reqStatus === 1
                                            ? "Open"
                                            : item.reqStatus === 2
                                                ? "Closed"
                                                : "New"
                                        }

                                    </td>


                                    <td>

                                        {item.reqStatus === 2 ? (

                                            <Link
                                                to={`/reopen-request/${item.requestId}`}
                                                state={{
                                                    userName: userName,
                                                    requestId: item.requestId
                                                }}
                                            >
                                                Re-Open
                                            </Link>

                                        ) : (

                                            <Link
                                                to={`/delete-request/${item.requestId}`}
                                                state={{
                                                    userName: userName,
                                                    requestId: item.requestId
                                                }}
                                            >
                                                Delete
                                            </Link>

                                        )}

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div>


            {/* Footer */}

            <footer className="vsr-footer">

                <p>
                    Copyright &copy; 2025 Accenture. All rights reserved.
                </p>

            </footer>

        </div>

    );

}

export default ViewServiceRequests;