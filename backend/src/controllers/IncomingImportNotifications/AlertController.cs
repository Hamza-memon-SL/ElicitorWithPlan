using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using backend.services;
using backend.models;

namespace backend.controllers
{
    [ApiController]
    [Route("api/alerts")]
    public class AlertController : ControllerBase
    {
        private readonly IAlertService _alertService;

        public AlertController(IAlertService alertService)
        {
            _alertService = alertService;
        }

        [HttpPost("warehouse")]
        public async Task<IActionResult> SendWarehouseAlert([FromBody] AlertRequestModel request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var result = await _alertService.SendWarehouseAlertAsync(request);
            if (result)
                return Ok(new { message = "Alert sent successfully." });
            
            return StatusCode(500, new { message = "Failed to send alert." });
        }
    }
}