using SistemaFinanceiro.DTOs;

namespace SistemaFinanceiro.Services.Intefaces
{
    public interface IPessoaService
    {
        Task<PessoaDTO> Criar(PessoaDTO dto);
        Task<PessoaDTO> Atualizar(int id, PessoaDTO dto);
        Task Deletar(int id);
        Task<List<PessoaDTO>> Listar();
        Task<PessoaDTO> ObterPorId(int id);
    }
}
