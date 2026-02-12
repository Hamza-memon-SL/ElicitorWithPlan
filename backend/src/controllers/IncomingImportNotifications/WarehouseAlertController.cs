using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using LogisticsManagement.Services;

namespace LogisticsManagement.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WarehouseAlertController : ControllerBase
    {
        private readonly WarehouseAlertService _warehouseAlertService;

        public WarehouseAlertController(WarehouseAlertService warehouseAlertService)
        {
            _warehouseAlertService = warehouseAlertService;
        }

        [HttpPost("send-alert")]
        public async Task<IActionResult> SendWarehouseAlert([FromBody] string importDetails)
        {
            if (string.IsNullOrWhiteSpace(importDetails))
            {
                return BadRequest("Import details cannot be empty.");
            }

            await _warehouseAlertService.SendAlertAsync(importDetails);
            return Ok("Alert sent successfully.");
        }
    }
}