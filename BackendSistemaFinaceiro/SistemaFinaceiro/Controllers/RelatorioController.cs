using Microsoft.AspNetCore.Mvc;
using SistemaFinanceiro.Services.Implementations;
using SistemaFinanceiro.Services.Intefaces;

namespace SistemaFinanceiro.Controllers
{
   
        [ApiController]
        [Route("api/relatorios")]
        public class RelatorioController : ControllerBase
        {
            private readonly IRelatorioService _service;

            public RelatorioController(IRelatorioService service)
            {
                _service = service;
        }

        [HttpGet("pessoas")]
        public async Task<IActionResult> TotaisPorPessoa()
        {
            try
            {
                return Ok(await _service.ObterTotaisPorPessoa());
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("categorias")]
        public async Task<IActionResult> GetTotaisPorCategoria()
        {
            try
            {
                var resultado = await _service.ObterTotaisPorCategoria();
                return Ok(resultado);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
