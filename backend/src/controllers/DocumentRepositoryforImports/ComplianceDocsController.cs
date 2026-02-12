using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace LogisticsManagementSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "ComplianceOfficer")]
    public class ComplianceDocsController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetComplianceDocs()
        {
            var docs = new List<object>
            {
                new { id = 1, name = "Import Guidelines PDF", url = "https://example.com/docs/import-guidelines.pdf" },
                new { id = 2, name = "Tariff Rules PDF", url = "https://example.com/docs/tariff-rules.pdf" },
                new { id = 3, name = "Customs Clearance Guide", url = "https://example.com/docs/customs-clearance.pdf" }
            };

            return Ok(docs);
        }
    }
}