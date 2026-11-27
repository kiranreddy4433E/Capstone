using Capstone.DAL.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static Capstone.DAL.Repository.HelpDeskDbContext;

namespace Capstone.DAL.Repository
{
    public class Repository : IRepository
    {
        private readonly HelpDeskDbContext _context;
        public Repository(HelpDeskDbContext context)
        {
            _context = context;
        }
        public bool Authenticate(User user)
        {
            try
            {
                var existingUser = _context.Users.Where(u => u.UserName == user.UserName).FirstOrDefault();
                if (existingUser != null && existingUser.Password == user.Password)
                {
                    return true; // Authentication successful
                }
                else
                {
                    //throw new UnauthorizedAccessException("Invalid username or password.");
                    return false; // Authentication failed
                }
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during authentication
                throw new Exception("An error occurred during authentication.", ex);
            }
        }

        public bool CloseRequest(int requestId)
        {
            bool isClosed = false;
            try
            {
                var request = _context.ServiceRequests.Where(r => r.RequestId == requestId).FirstOrDefault();
                if (request != null)
                {
                    var closedStatus = _context.Status.Where(s => s.Description == "Closed").FirstOrDefault();
                    if (closedStatus != null)
                    {
                        request.ReqStatus = closedStatus.StatusId;
                        _context.SaveChanges();
                        isClosed = true;
                    }
                }
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during the request closure
                //throw new Exception("An error occurred while closing the request.", ex);
                isClosed = false;
            }
            return isClosed;
        }

        public bool DeleteRequest(int requestId)
        {
            bool isDeleted = false;
            try
            {
                var request = _context.ServiceRequests.Where(r => r.RequestId == requestId).FirstOrDefault();
                if (request != null)
                {
                    _context.ServiceRequests.Remove(request);
                    _context.SaveChanges();
                    isDeleted = true;
                }
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during the request deletion
                throw new Exception("An error occurred while deleting the request.", ex);
                //isDeleted = false;
            }
            return isDeleted;
        }

        public ServiceRequest GetRequestById(int requestId)
        {
            ServiceRequest request = null;
            try
            {
                request = _context.ServiceRequests.Where(r => r.RequestId == requestId).FirstOrDefault();
                return request;
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during the request retrieval
                throw new Exception("An error occurred while retrieving the request.", ex);
            }
        }

        public List<ServiceRequest> GetRequestBySP(string UserName)
        {
            try
            {
                var requests = _context.ServiceRequests.Where(r => r.RaisedBy == UserName).Join(
                    _context.Status,
                    requests => requests.ReqStatus,
                    status => status.StatusId,
                    (requests, status) => new ServiceRequest
                    {
                        RequestId = requests.RequestId,
                        Description = requests.Description,
                        Details = requests.Details,
                        RaisedBy = requests.RaisedBy,
                        RaisedOn = requests.RaisedOn,
                        Justification = requests.Justification,
                        ReqStatus = status.StatusId
                    }).ToList();
                return requests;
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during the request retrieval
                throw new Exception("An error occurred while retrieving the requests.", ex);
            }
        }

        public User GetUser(string UserName)
        {
            try
            {
                var user = _context.Users.Where(u => u.UserName == UserName).FirstOrDefault();
                return user;
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during the user retrieval
                throw new Exception("An error occurred while retrieving the user.", ex);
            }
        }

        public int RaiseRequest(ServiceRequest newRequest)
        {
            try
            {
                _context.ServiceRequests.Add(newRequest);
                _context.SaveChanges();
                return newRequest.RequestId;
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during the request creation
                throw new Exception("An error occurred while raising the request.", ex);
            }
        }

        public bool ReOpenRequest(ServiceRequest request)
        {
            bool isReopened = false;
            try
            {
                var existingRequest = _context.ServiceRequests.Where(r => r.RequestId == request.RequestId).FirstOrDefault();
                if (existingRequest != null)
                {
                    var ClosedStatus = _context.Status.Where(s => s.Description == "Closed").FirstOrDefault();
                    if (ClosedStatus != null && existingRequest.ReqStatus == ClosedStatus.StatusId)
                    {
                        var OpenStatus = _context.Status.Where(s => s.Description == "Open").FirstOrDefault();
                        if (OpenStatus != null)
                        {
                            existingRequest.Justification = request.Justification;
                            existingRequest.ReqStatus = OpenStatus.StatusId;
                            _context.SaveChanges();
                            isReopened = true;
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during the request reopening
                throw new Exception("An error occurred while reopening the request.", ex);
            }
            return isReopened;
        }

        public List<ServiceRequest> ViewRequests()
        {
            try
            {
                var requests = _context.ServiceRequests.ToList();
                return requests;
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during the request retrieval
                throw new Exception("An error occurred while retrieving the requests.", ex);
            }
        }

        public List<ServiceRequest> ViewRequests(string UserName)
        {
            try
            {
                var requests = _context.ServiceRequests.Where(r => r.RaisedBy == UserName).ToList();
                return requests;
            }
            catch (Exception ex)
            {
                // Handle any exceptions that may occur during the request retrieval
                throw new Exception("An error occurred while retrieving the requests.", ex);
            }
        }
    }
}
