using SistemaFinanceiro.Domain.Enuns;
using SistemaFinanceiro.Domain.Results;
using Microsoft.EntityFrameworkCore; 
using SistemaFinanceiro.Infra.Data;
using SistemaFinanceiro.Repositories.Intefaces;

namespace SistemaFinanceiro.Repositories.Inplementations
{
    public class RelatorioRepository : IRelatorioRepository
    {

        private readonly AppDbContext _context;

        public RelatorioRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<TotalPessoaResult>> ObterTotaisPorPessoa()
        {
            var result = await _context.Pessoas
                .GroupJoin(
                    _context.Transacoes,
                    p => p.Id,
                    t => t.PessoaId,
                    (p, transacoes) => new TotalPessoaResult
                    {
                        PessoaId = p.Id,
                        Nome = p.Nome,
                        TotalReceita = transacoes
                            .Where(t => t.Tipo == TipoTransacao.Receita)
                            .Sum(t => (decimal?)t.Valor) ?? 0,
                        TotalDespesa = transacoes
                            .Where(t => t.Tipo == TipoTransacao.Despesa)
                            .Sum(t => (decimal?)t.Valor) ?? 0
                    })
                .OrderBy(x => x.Nome)
                .ToListAsync();

            return result;
        }

        public async Task<List<TotalCategoriaResult>> ObterTotaisPorCategoria()
        {
            var result = await _context.Categorias
                .GroupJoin(
                    _context.Transacoes,
                    c => c.Id,
                    t => t.CategoriaId,
                    (c, transacoes) => new TotalCategoriaResult
                    {
                        CategoriaId = c.Id,
                        Descricao = c.Descricao,
                        TotalReceita = transacoes
                            .Where(t => t.Tipo == TipoTransacao.Receita)
                            .Sum(t => (decimal?)t.Valor) ?? 0,
                        TotalDespesa = transacoes
                            .Where(t => t.Tipo == TipoTransacao.Despesa)
                            .Sum(t => (decimal?)t.Valor) ?? 0
                    })
                .OrderBy(x => x.Descricao)
                .ToListAsync();

            return result;
        }
    }
}
