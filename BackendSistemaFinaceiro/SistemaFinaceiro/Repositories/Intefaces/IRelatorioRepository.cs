using SistemaFinanceiro.Domain.Results;
using SistemaFinanceiro.DTOs;

namespace SistemaFinanceiro.Repositories.Intefaces
{
    public interface IRelatorioRepository
    {
        Task<List<TotalPessoaResult>> ObterTotaisPorPessoa();
        Task<List<TotalCategoriaResult>> ObterTotaisPorCategoria();
    }
}
