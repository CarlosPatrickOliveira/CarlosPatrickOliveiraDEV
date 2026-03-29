using SistemaFinanceiro.DTOs;

namespace SistemaFinanceiro.Services.Intefaces
{
    public interface ICategoriaService
    {
        Task<CategoriaDTO> Criar(CategoriaDTO dto);
        Task<List<CategoriaDTO>> Listar();
        Task<CategoriaDTO> ObterPorId(int id);
    }
}
