    import React, { useState } from "react";
    import './RaiseRequest.css';
    import axios from "axios";
    import { Link, useLocation } from "react-router-dom";

    function RaiseRequest() {

        const location = useLocation();
        //var name = null;

        const userName = location.state?.userName;

        const [description, setDescription] = useState("");
        const [details, setDetails] = useState("");
        const [requestId, setRequestId] = useState(null);

        const handleSubmit = async (e) => {

            e.preventDefault();

            if (description.trim() === "") {
                alert("Please enter description.");
                return;
            }

            if (details.trim() === "") {
                alert("Please enter details.");
                return;
            }

            try {

                const response = await axios.post(
                    'https://localhost:5193/api/ITSRPAPI/CreateNewSerRequest',
                    {
                        description: description,
                        details: details,
                        raisedBy: userName,
                        justification: "N/A", 
                        //reqStatus = 1
                    
                    },
                    {
                        withCredentials: true
                    }
                );

                console.log("Request created:", response.data);

                // Display the generated Request ID
                //name = response.data.userName;
                setRequestId(response.data);

            }
            catch (error) {

                if (error.response) {
                    console.error("API Error:", error.response.data);
                    alert(error.response.data);
                }
                else {
                    console.error("Error:", error.message);
                    alert("Unable to create service request.");
                }

            }
        };


        return (
            <div className="rr-container">

                {/* Header */}
                <div className="rr-nav">
                    <h1>
                        Your One Stop Web Site For All Service Requests!
                    </h1>
                </div>


                {/* Main section */}
                <section className="rr-section">

                    <h1>
                        Welcome {userName}
                    </h1>

                    <h2>
                        Raise New Request
                    </h2>


                    <form
                        className="rr-formGroup"
                        onSubmit={handleSubmit}
                    >

                        <label htmlFor="description">
                            Description
                        </label>

                        <br />

                        <input
                            type="text"
                            id="description"
                            name="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />

                        <br />


                        <label htmlFor="details">
                            Details
                        </label>

                        <br />

                        <textarea
                            id="details"
                            name="details"
                            rows="4"
                            cols="50"
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                        />

                        <br />

                        <button type="submit">
                            Save
                        </button>

                    </form>


                    {/* Display Request ID after successful save */}
                    {requestId !== null && (
                        <div className="rr-success">

                            <h3>
                                Your Request ID is: {requestId}
                            </h3>

                        </div>
                    )}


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
                <footer className="rr-footer">

                    <p>
                        Copyright &copy; 2025 Accenture. All rights reserved.
                    </p>

                </footer>

            </div>
        );
    }

    export default RaiseRequest;