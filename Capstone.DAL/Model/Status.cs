using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Model
{
    public class Status
    {
        //primary key
        [Key]
        public int StatusId { get; set; }
        [Required]
        [StringLength(50)]
        public string Description { get; set; }
    }
}
