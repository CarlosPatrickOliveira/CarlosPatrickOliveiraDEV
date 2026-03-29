using Microsoft.AspNetCore.Mvc;
using SistemaFinanceiro.DTOs;
using SistemaFinanceiro.Services.Intefaces;

namespace SistemaFinanceiro.Controllers
{
    
        [ApiController]
        [Route("api/categorias")]
        public class CategoriaController : ControllerBase 
        {
            private readonly ICategoriaService _service;

            public CategoriaController(ICategoriaService service)
            {
                _service = service;
            }

            [HttpPost]
            public async Task<IActionResult> Criar(CategoriaDTO dto)
            {
                try
                {
                    var result = await _service.Criar(dto);
                    return CreatedAtAction(nameof(ObterPorId), new { id = result.Id }, result);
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
                    var categorias = await _service.Listar();
                    return Ok(categorias);
                }
                catch (Exception ex)
                {
                    return BadRequest(ex.Message);
                }
            }

            [HttpGet("{id}")]
            public async Task<IActionResult> ObterPorId(int id)
            {
                try
                {
                    var categoria = await _service.ObterPorId(id);
                    return Ok(categoria);
                }
                catch (Exception ex)
                {
                    return BadRequest(ex.Message);
                }
            }
        }
}

