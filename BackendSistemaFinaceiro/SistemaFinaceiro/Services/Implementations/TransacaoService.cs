using SistemaFinanceiro.Domain.Entities;
using SistemaFinanceiro.Domain.Enuns;
using SistemaFinanceiro.DTOs;
using SistemaFinanceiro.Repositories.Intefaces;
using SistemaFinanceiro.Services.Intefaces;

namespace SistemaFinanceiro.Services.Implementations
{
  
        public class TransacaoService : ITransacaoService
        {
            private readonly ITransacaoRepository _transacaoRepository;
            private readonly IPessoaRepository _pessoaRepository;
            private readonly ICategoriaRepository _categoriaRepository;

            public TransacaoService(
                ITransacaoRepository transacaoRepository,
                IPessoaRepository pessoaRepository,
                ICategoriaRepository categoriaRepository)
            {
                _transacaoRepository = transacaoRepository;
                _pessoaRepository = pessoaRepository;
                _categoriaRepository = categoriaRepository;
            }

            public async Task<TransacaoDTO> Criar(TransacaoDTO dto)
            {
                var pessoa = await _pessoaRepository.GetById(dto.PessoaId);
                if (pessoa == null)
                    throw new Exception("Pessoa não encontrada");

                var categoria = await _categoriaRepository.GetById(dto.CategoriaId);
                if (categoria == null)
                    throw new Exception("Categoria não encontrada");

                // 🔥 REGRA 1: menor de idade
                if (pessoa.Idade < 18 && dto.Tipo == TipoTransacao.Receita)
                    throw new Exception("Menor de idade só pode ter despesas");

                // 🔥 REGRA 2: valor positivo
                if (dto.Valor <= 0)
                    throw new Exception("Valor deve ser positivo");

                // 🔥 REGRA 3: compatibilidade categoria
                if (categoria.Finalidade != FinalidadeCategoria.Ambas &&
                    (int)categoria.Finalidade != (int)dto.Tipo)
                {
                    throw new Exception("Categoria incompatível com o tipo da transação");
                }

                var transacao = new Transacao
                {
                    Descricao = dto.Descricao,
                    Valor = dto.Valor,
                    Tipo = dto.Tipo,
                    CategoriaId = dto.CategoriaId,
                    PessoaId = dto.PessoaId
                };

                var id = await _transacaoRepository.Create(transacao);

                dto.Id = id;
                return dto;
            }

            public async Task<List<TransacaoDTO>> Listar()
            {
                var transacoes = await _transacaoRepository.GetAll();

                return transacoes.Select(t => new TransacaoDTO
                {
                    Id = t.Id,
                    Descricao = t.Descricao,
                    Valor = t.Valor,
                    Tipo = t.Tipo,
                    CategoriaId = t.CategoriaId,
                    PessoaId = t.PessoaId
                }).ToList();
            }
        }
 }

