using Microsoft.AspNetCore.Mvc;
using SistemaFinanceiro.DTOs;
using SistemaFinanceiro.Services.Intefaces;

namespace SistemaFinanceiro.Controllers
{

    [ApiController]
    [Route("api/pessoas")]
    public class PessoaController : ControllerBase
    {
        private readonly IPessoaService _service;

        public PessoaController(IPessoaService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Criar(PessoaDTO dto)
        {
            try
            {
                var resultado = await _service.Criar(dto);
                return CreatedAtAction(nameof(Criar), new { id = resultado.Id }, resultado);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Deletar(int id)
        {
            try
            {
                await _service.Deletar(id);
                return NoContent();
            }
            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        public async Task<IActionResult> Listar()
        {
            try
            {
                var result = await _service.Listar();
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Atualizar(int id, PessoaDTO dto)
        {
            try
            {
                var pessoaAtualizada = await _service.Atualizar(id, dto);
                return Ok(pessoaAtualizada);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}

