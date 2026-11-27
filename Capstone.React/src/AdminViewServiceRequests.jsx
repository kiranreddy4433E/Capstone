import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./AdminViewServiceRequests.css";

function AdminViewServiceRequests() {

    const [request, setRequest] = useState([]);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();


    useEffect(() => {

        const getRequests = async () => {

            try {

                const response = await axios.get(
                    "https://localhost:5193/api/ITSRPAPI/GetAllRequest",
                    {
                        withCredentials: true
                    }
                );

                console.log("Admin API Response:", response.data);

                setRequest(response.data);

            }
            catch (error) {

                console.error("Admin API Error:", error);

                if (error.response) {

                    setError(error.response.data);

                }
                else {

                    setError(
                        "Unable to retrieve service requests."
                    );

                }

            }

        };

        getRequests();

    }, []);


    const handleLogout = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.get(
                "https://localhost:5193/api/ITSRPAPI/Logout",
                {
                    withCredentials: true
                }
            );

            console.log("Logout Response:", response.data);

            navigate("/");

        }
        catch (error) {

            console.error("Logout Error:", error);

            navigate("/");

        }

    };


    const handleClose = async (requestId) => {

        setError("");
        setMessage("");

        try {

            const response = await axios.get(
                `https://localhost:5193/api/ITSRPAPI/CloseRequest?requestId=${requestId}`,
                {
                    withCredentials: true
                }
            );

            console.log(
                "Close Request Response:",
                response.data
            );

            setMessage(
                "Request closed successfully."
            );


            // Update the status on the current screen
            setRequest((currentRequests) =>
                currentRequests.map((item) =>
                    item.requestId === requestId
                        ? {
                            ...item,
                            reqStatus: 2
                        }
                        : item
                )
            );

        }
        catch (error) {

            console.error(
                "Close Request API Error:",
                error
            );

            if (error.response) {

                setError(error.response.data);

            }
            else {

                setError(
                    "Unable to close service request."
                );

            }

        }

    };


    const getStatus = (statusId) => {

        if (statusId === 1) {
            return "Open";
        }

        if (statusId === 2) {
            return "Closed";
        }

        if (statusId === 3) {
            return "New";
        }

        return "Unknown";

    };


    return (

        <div className="avsr-container">


            {/* Header */}

            <div className="avsr-nav">

                <h1>
                    Your One Stop Web Site For All Service Requests!
                </h1>

            </div>


            {/* Logout */}

            <div className="avsr-logout">

                <a
                    href="#"
                    onClick={handleLogout}
                >
                    Logout
                </a>

            </div>


            {/* Main Content */}

            <section className="avsr-section">

                <h1>
                    Welcome admin
                </h1>


                {/* Search Requests */}

                <h2>

                    <Link to="/search-request">
                        Search Requests
                    </Link>

                </h2>


                {/* Error */}

                {error && (

                    <p className="avsr-error">

                        {typeof error === "string"
                            ? error
                            : "An error occurred."}

                    </p>

                )}


                {/* Success */}

                {message && (

                    <p className="avsr-success">

                        {message}

                    </p>

                )}


                {/* Requests */}

                {request.length === 0 ? (

                    <p>
                        No service requests found.
                    </p>

                ) : (

                    <table className="avsr-table">

                        <thead>

                            <tr>

                                <th>
                                    Request ID
                                </th>

                                <th>
                                    Description
                                </th>

                                <th>
                                    Requested By
                                </th>

                                <th>
                                    Creation Date
                                </th>

                                <th>
                                    Request Status
                                </th>

                                <th>
                                    Action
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
                                        {getStatus(item.reqStatus)}
                                    </td>

                                    <td>

                                        {item.reqStatus !== 2 && (

                                            <Link
                                                className="avsr-close-button"
                                                onClick={() =>
                                                    handleClose(
                                                        item.requestId
                                                    )
                                                }
                                            >
                                                Close Request
                                            </Link>

                                        )}

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}


                <br />

            </section>


            {/* Footer */}

            <footer className="avsr-footer">

                <p>
                    Copyright &copy; 2025 Accenture.
                    All rights reserved.
                </p>

            </footer>


        </div>

    );

}

export default AdminViewServiceRequests;