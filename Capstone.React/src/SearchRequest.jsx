import React, { useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import "./SearchRequest.css";

function SearchRequest() {

    const location = useLocation();

    const userName = location.state?.userName;

    const [requesterName, setRequesterName] = useState("");

    const [request, setRequest] = useState([]);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");


    const handleSearch = async (e) => {

        e.preventDefault();

        setError("");
        setMessage("");
        setRequest([]);


        // Validate requester name
        if (requesterName.trim() === "") {

            setError("Please enter the requester name.");

            return;
        }


        try {

            const response = await axios.get(
                "https://localhost:5193/api/ITSRPAPI/GetRequestByuserName",
                {
                    params: {
                        UserName: requesterName
                    },

                    withCredentials: true
                }
            );


            console.log(
                "Search Request API Response:",
                response.data
            );


            if (response.data.length === 0) {

                setMessage(
                    "No service requests found for the given requester."
                );

                return;
            }


            setRequest(response.data);

        }
        catch (error) {

            console.error(
                "Search Request API Error:",
                error
            );


            if (error.response) {

                setError(error.response.data);

            }
            else {

                setError(
                    "Unable to search service requests."
                );

            }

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


            // Update the status of the request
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

        <div className="sr-container">


            {/* Header */}

            <div className="sr-nav">

                <h1>
                    Your One Stop Web Site For All Service Requests!
                </h1>

            </div>


            {/* Main Content */}

            <section className="sr-section">


                <h1>
                    Search Requests
                </h1>


                {/* Search Form */}

                <form
                    className="sr-search-form"
                    onSubmit={handleSearch}
                >

                    <label htmlFor="requesterName">
                        Enter the Requester Name
                    </label>


                    <br />


                    <input
                        type="text"
                        id="requesterName"
                        value={requesterName}
                        onChange={(e) =>
                            setRequesterName(e.target.value)
                        }
                    />


                    <br />
                    <br />


                    <button type="submit">
                        Search
                    </button>

                </form>


                <br />


                {/* Error Message */}

                {error && (

                    <p className="sr-error">

                        {typeof error === "string"
                            ? error
                            : "An error occurred."}

                    </p>

                )}


                {/* Message */}

                {message && (

                    <p className="sr-message">
                        {message}
                    </p>

                )}


                {/* Search Results */}

                {request.length > 0 && (

                    <table className="sr-table">

                        <thead>

                            <tr>

                                <th>
                                    Request ID
                                </th>

                                <th>
                                    Description
                                </th>

                                <th>
                                    Details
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
                                        {item.details}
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
                                                className="sr-close-button"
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
                <br />


                {/* Back to Admin Home */}

                <Link
                    to="/admin-view-service-requests"
                    state={{
                        userName: userName
                    }}
                >
                    Back to List
                </Link>


            </section>


            {/* Footer */}

            <footer className="sr-footer">

                <p>
                    Copyright &copy; 2025 Accenture.
                    All rights reserved.
                </p>

            </footer>


        </div>

    );

}

export default SearchRequest;