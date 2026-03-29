using SistemaFinanceiro.Domain.Entities;

namespace SistemaFinanceiro.Repositories.Intefaces
{
    public interface ICategoriaRepository
    {
        Task<int> Create(Categoria categoria);
        Task<Categoria?> GetById(int id);
        Task<List<Categoria>> GetAll();
    }
}
