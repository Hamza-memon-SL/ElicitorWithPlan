using Microsoft.AspNetCore.Mvc;
using backend.services;

namespace backend.controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AnalyticsController : ControllerBase
    {
        private readonly AnalyticsService _analyticsService;

        public AnalyticsController(AnalyticsService analyticsService)
        {
            _analyticsService = analyticsService;
        }

        [HttpGet("import-activity")]
        public IActionResult GetImportActivity()
        {
            try
            {
                var data = _analyticsService.GetImportActivityAnalytics();
                return Ok(data);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while fetching import activity analytics.", error = ex.Message });
            }
        }
    }
}