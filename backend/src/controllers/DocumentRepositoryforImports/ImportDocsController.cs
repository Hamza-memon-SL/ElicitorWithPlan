using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace LogisticsManagement.Controllers
{
    [ApiController]
    [Route("/import-docs")]
    public class ImportDocsController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetImportDocs()
        {
            var docs = new List<object>
            {
                new { id = 1, name = "Compliance Guide", url = "https://example.com/docs/compliance-guide.pdf" },
                new { id = 2, name = "Import Regulations", url = "https://example.com/docs/import-regulations.pdf" },
                new { id = 3, name = "Tariff Calculator Manual", url = "https://example.com/docs/tariff-manual.pdf" }
            };

            return Ok(docs);
        }
    }
}