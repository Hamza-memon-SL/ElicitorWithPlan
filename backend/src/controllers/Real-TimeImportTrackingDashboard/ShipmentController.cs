using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc;
using backend.src.services;
using backend.src.models;

namespace backend.src.controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ShipmentController : ControllerBase
    {
        private readonly ShipmentService _shipmentService;

        public ShipmentController(ShipmentService shipmentService)
        {
            _shipmentService = shipmentService;
        }

        [HttpGet("/shipments")]
        public ActionResult<IEnumerable<ShipmentModel>> GetShipments()
        {
            try
            {
                var shipments = _shipmentService.GetAllShipments();
                return Ok(shipments);
            }
            catch (System.Exception)
            {
                return StatusCode(500, "An error occurred while fetching shipment statuses.");
            }
        }
    }
}