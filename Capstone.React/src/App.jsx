import { BrowserRouter, Routes, Route } from 'react-router-dom'; 
import Login from './Login.jsx';
import ViewServiceRequests from './ViewServiceRequests.jsx';
import RaiseRequest from './RaiseRequest.jsx';
import DeleteRequest from './DeleteRequest.jsx';
import ReOpenRequest from './ReOpenRequest.jsx';
import AdminViewServiceRequests from "./AdminViewServiceRequests";
import SearchRequest from './SearchRequest';


function App() {

    //--------------------Setting up the routes for the application--------------------//

  return (
      <>
          <BrowserRouter>
              <Routes>
                  <Route path="/" element={<Login />} />
                  <Route path="/view-service-requests" element={<ViewServiceRequests />} />
                  <Route path="/Raise-Request" element={<RaiseRequest />} />
                  <Route
                      path="/delete-request/:requestId"
                      element={<DeleteRequest />}
                  />
                  <Route
                      path="/reopen-request/:requestId"
                      element={<ReOpenRequest />}
                  />
                  <Route
                      path="/admin-view-service-requests"
                      element={<AdminViewServiceRequests />}
                  />
                  <Route
                      path="/search-request"
                      element={<SearchRequest />}
                  />
              </Routes>
          </BrowserRouter>
    </>
  )
}

export default App
