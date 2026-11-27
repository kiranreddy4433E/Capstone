using Capstone.DAL.Model;
using Capstone.DAL.Repository;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Capstone.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ITSRPAPIController : ControllerBase
    {

        private readonly IRepository _repo;
        public ITSRPAPIController(IRepository _repo)
        {
            this._repo = _repo;
        }

        [HttpGet("Authenticate")]
        public IActionResult Authenticate(string UserName, string Password)
        {
            // Call the repository method to authenticate the user
            bool isAuthenticated = _repo.Authenticate(
                new User
                {
                    UserName = UserName,
                    Password = Password
                });
            if (isAuthenticated)
            {
                var user = _repo.GetUser(UserName);

                if (user == null)
                {
                    return Unauthorized("User not found.");
                }

                HttpContext.Session.SetString("UserName", user.UserName);
                HttpContext.Session.SetString("RoleId", user.RoleId.ToString());
                return Ok(new
                {
                    message = "Login successful",
                    userName = HttpContext.Session.GetString("UserName"),
                    roleId = HttpContext.Session.GetString("RoleId")
                });
            }
            else
            {
                return Unauthorized("Invalid username or password.");
            }
        }


        [HttpGet("GetRequestBySP")]
        public IActionResult GetRequestBySP()
        {
            var userName = HttpContext.Session.GetString("UserName");
            var roleId = HttpContext.Session.GetString("RoleId");

            if (userName == null)
            {
                return Unauthorized("User is not authenticated.");
            }

            if (roleId != "1")
            {
                return StatusCode(403, "User does not have permission to access this resource.");
            }

            var requests = _repo.GetRequestBySP(userName);

            //if (requests == null || requests.Count == 0)
            //{
            //    return NotFound("No service requests found.");
            //}

            return Ok(requests);
        }


        [HttpGet("GetAllRequest")]
        public IActionResult GetAllRequest()
        {
            var userName = HttpContext.Session.GetString("UserName");
            var roleId = HttpContext.Session.GetString("RoleId");
            if (userName == null)
            {
                return Unauthorized("User is not authenticated.");
            }
            if (roleId != "2")  
            {
                return StatusCode(403, "User does not have permission to access this resource.");
            }
            var requests = _repo.ViewRequests();

            if (requests == null || requests.Count == 0)
            {
                return NotFound("No service requests found.");
            }

            return Ok(requests);
        }

        [HttpGet("GetRequestByuserName")]
        public IActionResult GetRequestByUN(string UserName)
        {
            var userName = HttpContext.Session.GetString("UserName");
            var roleId = HttpContext.Session.GetString("RoleId");
            if (userName == null)
            {
                return Unauthorized("User is not authenticated.");
            }
            if (roleId != "2")  
            {
                return StatusCode(403, "User does not have permission to access this resource.");
            }
            var requests = _repo.ViewRequests(UserName);
            return Ok(requests);

        }
        [HttpPut("reopen")]
        public IActionResult ReOpenRequest(ServiceRequest request)
        {
            var userName = HttpContext.Session.GetString("UserName");
            var roleId = HttpContext.Session.GetString("RoleId");
            if (userName == null)
            {
                return Unauthorized("User is not authenticated.");
            }
            if (roleId != "1")  
            {
                return StatusCode(403, "User does not have permission to access this resource.");
            }
            if (string.IsNullOrWhiteSpace(request.Justification))
            {
                return BadRequest("Justification is required.");
            }
            var exiatRe = _repo.ReOpenRequest(request);
            return Ok(exiatRe);
        }


        [HttpPost("CreateNewSerRequest")]
        public IActionResult Post(ServiceRequest newRequest)
        {
            var userName = HttpContext.Session.GetString("UserName");
            var roleId = HttpContext.Session.GetString("RoleId");
            if (userName == null)
            {
                return Unauthorized("User is not authenticated.");
            }
            if (roleId != "1")
            {
                return StatusCode(403, "User does not have permission to access this resource.");
            }

            newRequest.RaisedBy = userName;
            newRequest.Justification = "N/A";
            newRequest.ReqStatus = 3; // New

            var newReqId = _repo.RaiseRequest(newRequest);

            return CreatedAtAction(
                nameof(GetRequestById),
                new { requestId = newReqId },
                newReqId);
        }


        [HttpGet("GetRequestById")]
        public IActionResult GetRequestById(int requestId)
        {
            var userName = HttpContext.Session.GetString("UserName");
            var roleId = HttpContext.Session.GetString("RoleId");
            if (userName == null)
            {
                return Unauthorized("User is not authenticated.");
            }
            //if (roleId != "2")  
            //{
            //    return StatusCode(403, "User does not have permission to access this resource.");
            //}
            var request = _repo.GetRequestById(requestId);

            if (request == null)
            {
                return NotFound("Request not found.");
            }
            return Ok(request);
        }
        [HttpGet("GetUser")]
        public IActionResult GetUser(string UserName)
        {
            var userName = HttpContext.Session.GetString("UserName");
            var roleId = HttpContext.Session.GetString("RoleId");
            if (userName == null)
            {
                return Unauthorized("User is not authenticated.");
            }
            //if (roleId != "2")  
            //{
            //    return StatusCode(403, "User does not have permission to access this resource.");
            //}
            var user = _repo.GetUser(UserName);
            if (user == null)
            {
                return NotFound("User not found.");
            }
            return Ok(user);
        }
        [HttpGet("CloseRequest")]
        public IActionResult CloseRequest(int requestId)
        {
            var userName = HttpContext.Session.GetString("UserName");
            var roleId = HttpContext.Session.GetString("RoleId");
            if (userName == null)
            {
                return Unauthorized("User is not authenticated.");
            }
            if (roleId != "2")  
            {
                return StatusCode(403, "User does not have permission to access this resource.");
            }
            var closeReq = _repo.CloseRequest(requestId);
            if (!closeReq)
            {
                return NotFound("Request not found.");
            }
            return Ok(closeReq);
        }
        [HttpDelete("Delete")]
        public IActionResult DeleteRequest(int requestId)
        {
            var userName = HttpContext.Session.GetString("UserName");
            var roleId = HttpContext.Session.GetString("RoleId");
            if (userName == null)
            {
                return Unauthorized("User is not authenticated.");
            }
            if (roleId != "1")
            {
                return StatusCode(403, "User does not have permission to access this resource.");
            }
            var deleteReq = _repo.DeleteRequest(requestId);
            if (!deleteReq)
            {
                return NotFound("Request not found.");
            }
            return Ok(deleteReq);
        }
        [HttpGet("Logout")]
        public IActionResult Logout()
        {
            HttpContext.Session.Clear();

            return Ok("Logout successful.");
        }
    }
}

