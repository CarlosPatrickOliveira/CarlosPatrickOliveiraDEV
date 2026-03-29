using Microsoft.EntityFrameworkCore;
using SistemaFinanceiro.Domain.Entities;
using SistemaFinanceiro.Infra.Data;
using SistemaFinanceiro.Repositories.Intefaces;

namespace SistemaFinanceiro.Repositories.Inplementations
{
    public class CategoriaRepository : ICategoriaRepository
    {
        private readonly AppDbContext _context;

        public CategoriaRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<int> Create(Categoria categoria)
        {
            _context.Categorias.Add(categoria);
            await _context.SaveChangesAsync();
            return categoria.Id;
        }

        public async Task<Categoria?> GetById(int id) 
        {
            return await _context.Categorias
                .AsNoTracking()
                .FirstOrDefaultAsync(c => c.Id == id);
        }

        public async Task<List<Categoria>> GetAll()
        {
            return await _context.Categorias
                .AsNoTracking()
                .ToListAsync();
        }

    }
}
