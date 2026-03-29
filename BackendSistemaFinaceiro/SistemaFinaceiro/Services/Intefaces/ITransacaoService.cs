using SistemaFinanceiro.DTOs;

namespace SistemaFinanceiro.Services.Intefaces
{
    public interface ITransacaoService
    {
        Task<TransacaoDTO> Criar(TransacaoDTO dto);
        Task<List<TransacaoDTO>> Listar();
    }
}
