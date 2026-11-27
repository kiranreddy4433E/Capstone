using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Model
{
    public class ServiceRequest
    {
        //primary key
        [Key]
        public int RequestId { get; set; }
        [Required]
        [StringLength(50)]
        public string Description { get; set; }
        [Required]
        [StringLength(100)]
        public string Details { get; set; }
        [Required]
        [StringLength(20)]
        public string RaisedBy { get; set; }
        [Required]
        public DateTime RaisedOn { get; set; } = DateTime.Now;
        [Required]
        [StringLength(50)]
        public string Justification { get; set; }
        //Navigation property from Status to ServiceRequest
        public int ReqStatus { get; set; }


    }
}
