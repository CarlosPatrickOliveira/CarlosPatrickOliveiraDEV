using SistemaFinanceiro.Domain.Entities;
using Microsoft.EntityFrameworkCore; 
using SistemaFinanceiro.Infra.Data;
using SistemaFinanceiro.Repositories.Intefaces;

namespace SistemaFinanceiro.Repositories.Inplementations
{
    public class TransacaoRepository : ITransacaoRepository
    {
    private readonly AppDbContext _context;

        public TransacaoRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<int> Create(Transacao transacao)
        {
            _context.Transacoes.Add(transacao);
            await _context.SaveChangesAsync();
            return transacao.Id;
        }

        public async Task<List<Transacao>> GetAll()
        {
            return await _context.Transacoes
                .AsNoTracking()
                .ToListAsync();
        }

        public async Task DeleteByPessoaId(int pessoaId)
        {
            var transacoes = await _context.Transacoes
                .Where(t => t.PessoaId == pessoaId)
                .ToListAsync();

            _context.Transacoes.RemoveRange(transacoes);
            await _context.SaveChangesAsync();
        }
    }
}
