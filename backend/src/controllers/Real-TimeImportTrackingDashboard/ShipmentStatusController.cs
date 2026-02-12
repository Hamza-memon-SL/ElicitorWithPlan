using Microsoft.AspNetCore.Mvc;
using System.Linq;
using System.Threading.Tasks;
using LogisticsManagement.backend.src.services;

namespace LogisticsManagement.backend.src.controllers
{
    [ApiController]
    [Route("api/shipments")]
    public class ShipmentStatusController : ControllerBase
    {
        private readonly ShipmentService _shipmentService;

        public ShipmentStatusController(ShipmentService shipmentService)
        {
            _shipmentService = shipmentService;
        }

        [HttpGet("status")]
        public async Task<IActionResult> GetShipmentStatus()
        {
            try
            {
                var shipments = await _shipmentService.GetShipmentStatusAsync();
                return Ok(shipments.Select(s => new
                {
                    id = s.Id,
                    status = s.Status,
                    updatedAt = s.UpdatedAt
                }));
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = "An error occurred while fetching shipment status.", details = ex.Message });
            }
        }
    }
}