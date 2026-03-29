using SistemaFinanceiro.Domain.Entities;
using SistemaFinanceiro.DTOs;
using SistemaFinanceiro.Repositories.Intefaces;
using SistemaFinanceiro.Services.Intefaces;

namespace SistemaFinanceiro.Services.Implementations
{
        public class CategoriaService : ICategoriaService
        {
            private readonly ICategoriaRepository _repository;

            public CategoriaService(ICategoriaRepository repository)
            {
                _repository = repository;
            }

            public async Task<CategoriaDTO> Criar(CategoriaDTO dto)
            {
                if (string.IsNullOrWhiteSpace(dto.Descricao))
                    throw new Exception("Descrição é obrigatória");

                if (dto.Descricao.Length > 400)
                    throw new Exception("Descrição deve ter no máximo 400 caracteres");

                var categoria = new Categoria
                {
                    Descricao = dto.Descricao,
                    Finalidade = dto.Finalidade
                };

                var id = await _repository.Create(categoria);

                return new CategoriaDTO
                {
                    Id = id,
                    Descricao = categoria.Descricao,
                    Finalidade = categoria.Finalidade
                };
            }

            public async Task<List<CategoriaDTO>> Listar()
            {
                var categorias = await _repository.GetAll();

                return categorias.Select(c => new CategoriaDTO
                {
                    Id = c.Id,
                    Descricao = c.Descricao,
                    Finalidade = c.Finalidade
                }).ToList();
            }

            public async Task<CategoriaDTO> ObterPorId(int id)
            {
                var categoria = await _repository.GetById(id);

                if (categoria == null)
                    throw new Exception("Categoria não encontrada");

                return new CategoriaDTO
                {
                    Id = categoria.Id,
                    Descricao = categoria.Descricao,
                    Finalidade = categoria.Finalidade
                };
            }
        }
    }
