using Capstone.DAL.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Repository
{
    public interface IRepository
    {
        public bool Authenticate(User user);
        public List<ServiceRequest> ViewRequests();
        public List<ServiceRequest> ViewRequests(string UserName);
        public int RaiseRequest(ServiceRequest newRequest);
        public ServiceRequest GetRequestById(int requestId);
        public bool ReOpenRequest(ServiceRequest requestId);
        public List<ServiceRequest> GetRequestBySP(string UserName);
        public bool CloseRequest(int requestId);
        public bool DeleteRequest(int requestId);
        public User GetUser(string UserName);
    }
}
