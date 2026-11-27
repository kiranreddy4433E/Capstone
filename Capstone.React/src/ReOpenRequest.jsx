import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import "./ReOpenRequest.css";

function ReOpenRequest() {

    const location = useLocation();

    const requestId = location.state?.requestId;
    const userName = location.state?.userName;

    const [request, setRequest] = useState(null);

    const [justification, setJustification] = useState("");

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

                console.log(
                    "Re-Open Request API Response:",
                    response.data
                );

                setRequest(response.data);

            }
            catch (error) {

                console.error(
                    "Get Request API Error:",
                    error
                );

                if (error.response) {

                    setError(error.response.data);

                }
                else {

                    setError(
                        "Unable to retrieve service request."
                    );

                }

            }

        };

        getRequest();

    }, [requestId]);


    const handleReOpen = async () => {

        setMessage("");
        setError("");


        // Justification is mandatory
        if (justification.trim() === "") {

            setError(
                "Justification is mandatory to re-open the request."
            );

            return;
        }


        try {

            // Create the complete object
            // using the request received from the backend
            const updatedRequest = {

                ...request,

                requestId: requestId,

                raisedBy: userName,

                justification: justification

            };


            console.log(
                "Re-Open Request Object:",
                updatedRequest
            );


            const response = await axios.put(

                "https://localhost:5193/api/ITSRPAPI/reopen",

                updatedRequest,

                {
                    withCredentials: true
                }

            );


            console.log(
                "Re-Open Response:",
                response.data
            );


            setMessage(
                "Request re-opened successfully."
            );


            // Update the screen with the submitted data
            setRequest(updatedRequest);

        }
        catch (error) {

            console.error(
                "Re-Open API Error:",
                error
            );

            if (error.response) {

                console.error(
                    "Server Response:",
                    error.response.data
                );

                if (typeof error.response.data === "string") {

                    setError(error.response.data);

                }
                else {

                    setError(
                        "Unable to re-open service request."
                    );

                }

            }
            else {

                setError(
                    "Unable to re-open service request."
                );

            }

        }

    };


    return (

        <div className="ror-container">


            {/* Header */}

            <div className="ror-nav">

                <h1>
                    Your One Stop Web Site For All Service Requests!
                </h1>

            </div>


            {/* Main Content */}

            <section className="ror-section">


                <h1>
                    Welcome {userName}
                </h1>


                <h2>
                    Re-Open Request
                </h2>


                {/* Error Message */}

                {error && (

                    <p className="ror-error">

                        {typeof error === "string"
                            ? error
                            : "An error occurred."}

                    </p>

                )}


                {/* Success Message */}

                {message && (

                    <p className="ror-success">

                        {message}

                    </p>

                )}


                {/* Request Details */}

                {request && (

                    <table className="ror-table">

                        <tbody>


                            <tr>

                                <th>
                                    Description
                                </th>

                                <td>
                                    {request.description}
                                </td>

                            </tr>


                            <tr>

                                <th>
                                    Details
                                </th>

                                <td>
                                    {request.details}
                                </td>

                            </tr>


                            <tr>

                                <th>
                                    Creation Date
                                </th>

                                <td>
                                    {request.raisedOn}
                                </td>

                            </tr>


                            <tr>

                                <th>
                                    Justification
                                </th>

                                <td>

                                    <textarea
                                        rows="5"
                                        value={justification}
                                        onChange={(e) =>
                                            setJustification(
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter justification for re-opening the request"
                                    />

                                </td>

                            </tr>


                        </tbody>

                    </table>

                )}


                {/* Re-Open Button */}

                {request && !message && (

                    <button
                        className="ror-button"
                        onClick={handleReOpen}
                    >
                        Re-Open Request
                    </button>

                )}


                <br />
                <br />


                {/* Back to List */}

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

            <footer className="ror-footer">

                <p>
                    Copyright &copy; 2025 Accenture.
                    All rights reserved.
                </p>

            </footer>


        </div>

    );

}

export default ReOpenRequest;