import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import "./DeleteRequest.css";

function DeleteRequest() {

    const location = useLocation();

    const requestId = location.state?.requestId;
    const userName = location.state?.userName;

    const [request, setRequest] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {

        const getRequest = async () => {

            if (!requestId) {
                setError("Request ID is missing.");
                return;
            }

            try {

                const response = await axios.get(
                    `https://localhost:5193/api/ITSRPAPI/GetRequestById?requestId=${requestId}`,
                    {
                        withCredentials: true
                    }
                );

                console.log("Delete Request API Response:", response.data);

                setRequest(response.data);

            }
            catch (error) {

                console.error("API Error:", error);

                if (error.response) {
                    setError(error.response.data);
                }
                else {
                    setError("Unable to retrieve service request.");
                }
            }
        };

        getRequest();

    }, [requestId]);


    const handleDelete = async () => {

        try {

            const response = await axios.delete(
                `https://localhost:5193/api/ITSRPAPI/Delete?requestId=${requestId}`,

                {
                    withCredentials: true
                }
            );

            console.log("Delete Response:", response.data);

            setMessage("Request deleted successfully.");

            setRequest(null);

        }
        catch (error) {

            console.error("Delete API Error:", error);

            if (error.response) {
                setError(error.response.data);
            }
            else {
                setError("Unable to delete service request.");
            }
        }
    };


    return (

        <div className="dr-container">

            {/* Header */}
            <div className="dr-nav">

                <h1>
                    Your One Stop Web Site For All Service Requests!
                </h1>

            </div>


            {/* Main Content */}
            <section className="dr-section">

                <h1>
                    Are you sure you want to delete this?
                </h1>


                {/* Error Message */}
                {error && (

                    <p className="dr-error">
                        {typeof error === "string"
                            ? error
                            : "An error occurred."}
                    </p>

                )}


                {/* Success Message */}
                {message && (

                    <p className="dr-success">
                        {message}
                    </p>

                )}


                {/* Request Details */}
                {request && (

                    <table className="dr-table">

                        <thead>

                            <tr>
                                <th>Description</th>
                                <th>Details</th>
                                <th>Creation Date</th>
                            </tr>

                        </thead>


                        <tbody>

                            <tr>

                                <td>
                                    {request.description}
                                </td>

                                <td>
                                    {request.details}
                                </td>

                                <td>
                                    {request.raisedOn}
                                </td>

                            </tr>

                        </tbody>

                    </table>

                )}


                {/* Delete Button */}
                {request && (

                    <button
                        className="dr-delete-button"
                        onClick={handleDelete}
                    >
                        Delete Request
                    </button>

                )}


                <br />
                <br />


                <Link
                    to="/view-service-requests"
                    state={{
                        userName: userName
                    }}
                >
                    Back to List
                </Link>

            </section>


            {/* Footer */}
            <footer className="dr-footer">

                <p>
                    Copyright &copy; 2025 Accenture. All rights reserved.
                </p>

            </footer>

        </div>
    );
}

export default DeleteRequest;