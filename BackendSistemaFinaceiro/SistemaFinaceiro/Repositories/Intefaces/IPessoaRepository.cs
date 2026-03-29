

using SistemaFinanceiro.Domain.Entities;

namespace SistemaFinanceiro.Repositories.Intefaces
{
    public interface IPessoaRepository
    {
       
            Task<int> Create(Pessoa pessoa);
            Task Update(Pessoa pessoa);
            Task Delete(int id);
            Task<Pessoa?> GetById(int id);
            Task<List<Pessoa>> GetAll();
        
    }
}
