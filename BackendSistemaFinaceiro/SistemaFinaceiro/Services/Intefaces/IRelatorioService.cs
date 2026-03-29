using SistemaFinanceiro.DTOs;

namespace SistemaFinanceiro.Services.Intefaces
{
    public interface IRelatorioService
    {
        Task<List<TotalPessoaDTO>> ObterTotaisPorPessoa();
        Task<List<TotalCategoriaDTO>> ObterTotaisPorCategoria();
    }
}
