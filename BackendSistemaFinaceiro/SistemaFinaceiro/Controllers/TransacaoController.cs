using Microsoft.AspNetCore.Mvc;
using SistemaFinanceiro.DTOs;
using SistemaFinanceiro.Services.Intefaces;

namespace SistemaFinanceiro.Controllers
{
        [ApiController]
        [Route("api/transacoes")]
        public class TransacoesController : ControllerBase
        {
            private readonly ITransacaoService _service;

            public TransacoesController(ITransacaoService service)
            {
                _service = service;
            }

            [HttpPost]
            public async Task<IActionResult> Criar(TransacaoDTO dto)
            {
                try
                {
                    await _service.Criar(dto);
                    return Ok();
                }
                catch (Exception ex)
                {
                    return BadRequest(ex.Message);
                }
            }

            [HttpGet]
            public async Task<IActionResult> Listar()
            {
                try
                {
                    return Ok(await _service.Listar());
                }
                catch (Exception ex)
                {
                    return BadRequest(ex.Message);
                }
            }
        }
}
