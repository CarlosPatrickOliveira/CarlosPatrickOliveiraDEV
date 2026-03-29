using SistemaFinanceiro.Domain.Entities;
using SistemaFinanceiro.Domain.Enuns;
using SistemaFinanceiro.Domain.Results;
using SistemaFinanceiro.DTOs;
using SistemaFinanceiro.Repositories.Intefaces;
using SistemaFinanceiro.Services.Intefaces;
using System.Transactions;

namespace SistemaFinanceiro.Services.Implementations
{
    public class RelatorioService : IRelatorioService
    {
        private readonly IRelatorioRepository _relatorioRepository;

        public RelatorioService(IRelatorioRepository transacaoRepository)
        {
            _relatorioRepository = transacaoRepository;
        }

        public async Task<List<TotalPessoaDTO>> ObterTotaisPorPessoa()
        {
            // 1. Busca os dados brutos do repositório
            var dados = await _relatorioRepository.ObterTotaisPorPessoa();

            // 2. Mapeia para o DTO garantindo que o Nome e ID sejam passados
            var lista = dados.Select(x => new TotalPessoaDTO
            {
                PessoaId = x.PessoaId, 
                Nome = x.Nome,         
                TotalReceita = x.TotalReceita,
                TotalDespesa = x.TotalDespesa,
                Saldo = x.TotalReceita - x.TotalDespesa
            }).ToList();

            // 3. Cálculo do TOTAL GERAL baseado na lista mapeada
            var totalReceitaGeral = lista.Sum(x => x.TotalReceita);
            var totalDespesaGeral = lista.Sum(x => x.TotalDespesa);

            // 4. Adiciona a linha de rodapé com o acumulado de todos
            lista.Add(new TotalPessoaDTO
            {
                PessoaId = 0,
                Nome = "TOTAL GERAL",
                TotalReceita = totalReceitaGeral,
                TotalDespesa = totalDespesaGeral,
                Saldo = totalReceitaGeral - totalDespesaGeral
            });

            return lista;
        }

        public async Task<List<TotalCategoriaDTO>> ObterTotaisPorCategoria()
        {
            var dados = await _relatorioRepository.ObterTotaisPorCategoria();

            var lista = dados.Select(x => new TotalCategoriaDTO
            {
                CategoriaId = x.CategoriaId,
                Descricao = x.Descricao,
                TotalReceita = x.TotalReceita,
                TotalDespesa = x.TotalDespesa,
                Saldo = x.TotalReceita - x.TotalDespesa
            }).ToList();

            // 🔥 TOTAL GERAL
            var totalReceita = lista.Sum(x => x.TotalReceita);
            var totalDespesa = lista.Sum(x => x.TotalDespesa);

            lista.Add(new TotalCategoriaDTO
            {
                CategoriaId = 0,
                Descricao = "TOTAL GERAL",
                TotalReceita = totalReceita,
                TotalDespesa = totalDespesa,
                Saldo = totalReceita - totalDespesa
            });

            return lista;
        }
    }
}
