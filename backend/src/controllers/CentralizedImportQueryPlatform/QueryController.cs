using Microsoft.AspNetCore.Mvc;
using backend.src.services;
using backend.src.models;
using System.Threading.Tasks;

namespace backend.src.controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class QueryController : ControllerBase
    {
        private readonly QueryService _queryService;

        public QueryController(QueryService queryService)
        {
            _queryService = queryService;
        }

        [HttpPost]
        public async Task<IActionResult> SubmitQuery([FromBody] Query newQuery)
        {
            if (newQuery == null || string.IsNullOrEmpty(newQuery.Title) || string.IsNullOrEmpty(newQuery.Description))
            {
                return BadRequest("Invalid query details.");
            }

            try
            {
                await _queryService.AddQueryAsync(newQuery);
                return Ok(new { message = "Query submitted successfully." });
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new { error = ex.Message });
            }
        }
    }
}