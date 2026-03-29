using SistemaFinanceiro.Domain.Entities;

namespace SistemaFinanceiro.Repositories.Intefaces
{
    public interface ITransacaoRepository
    {
        Task<int> Create(Transacao transacao);
        Task<List<Transacao>> GetAll();

        Task DeleteByPessoaId(int pessoaId);

    }
}
