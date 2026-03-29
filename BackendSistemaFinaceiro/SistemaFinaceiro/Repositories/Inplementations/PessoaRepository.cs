using Microsoft.AspNetCore.Connections;
using Microsoft.EntityFrameworkCore;
using SistemaFinanceiro.Domain.Entities;
using SistemaFinanceiro.Infra.Data;
using SistemaFinanceiro.Repositories.Intefaces;

namespace SistemaFinanceiro.Repositories.Inplementations
{
    public class PessoaRepository : IPessoaRepository
    {
        private readonly AppDbContext _context;

        public PessoaRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<int> Create(Pessoa pessoa)
        {
            _context.Pessoas.Add(pessoa);
            await _context.SaveChangesAsync();
            return pessoa.Id;
        }

        public async Task Update(Pessoa pessoa)
        {
            _context.Pessoas.Update(pessoa);
            await _context.SaveChangesAsync();
        }

        public async Task Delete(int id)
        {
            var pessoa = await _context.Pessoas.FindAsync(id);

            if (pessoa != null)
            {
                _context.Pessoas.Remove(pessoa);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<Pessoa?> GetById(int id) // Adicione o '?' aqui
        {
            return await _context.Pessoas
                .AsNoTracking()
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<List<Pessoa>> GetAll()
        {
            return await _context.Pessoas
                .AsNoTracking()
                .ToListAsync();
        }
    }
}
