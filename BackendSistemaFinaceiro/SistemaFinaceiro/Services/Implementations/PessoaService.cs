using SistemaFinanceiro.Domain.Entities;
using SistemaFinanceiro.DTOs;
using SistemaFinanceiro.Repositories.Intefaces;
using SistemaFinanceiro.Services.Intefaces;

namespace SistemaFinanceiro.Services.Implementations
{
    public class PessoaService : IPessoaService
    {
        private readonly IPessoaRepository _pessoaRepository;
        private readonly ITransacaoRepository _transacaoRepository;

        public PessoaService(
            IPessoaRepository pessoaRepository,
            ITransacaoRepository transacaoRepository)
        {
            _pessoaRepository = pessoaRepository;
            _transacaoRepository = transacaoRepository;
        }

        public async Task<PessoaDTO> Criar(PessoaDTO dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Nome))
                throw new Exception("Nome é obrigatório");

            var pessoa = new Pessoa
            {
                Nome = dto.Nome,
                Idade = dto.Idade
                // Não enviamos Id porque EF Core / IDENTITY no banco resolve isso.
            };

            var id = await _pessoaRepository.Create(pessoa);

            // Montamos o PessoaDTO devolvendo *inclusive* o Id recém-gerado.
            return new PessoaDTO
            {
                Id = id,
                Nome = dto.Nome,
                Idade = dto.Idade
            };
        }

        public async Task<PessoaDTO> Atualizar(int id, PessoaDTO dto)
        {
            var pessoa = await _pessoaRepository.GetById(id);

            if (pessoa == null)
                throw new Exception("Pessoa não encontrada");

            // 🔥 validações
            if (string.IsNullOrWhiteSpace(dto.Nome))
                throw new Exception("Nome é obrigatório");

            if (dto.Nome.Length > 200)
                throw new Exception("Nome deve ter no máximo 200 caracteres");

            if (dto.Idade < 0)
                throw new Exception("Idade inválida");

            // atualização
            pessoa.Nome = dto.Nome;
            pessoa.Idade = dto.Idade;

            await _pessoaRepository.Update(pessoa);

            return new PessoaDTO
            {
                Id = pessoa.Id,
                Nome = pessoa.Nome,
                Idade = pessoa.Idade
            };
        }

        public async Task Deletar(int id)
        {
            var pessoa = await _pessoaRepository.GetById(id);
            if (pessoa == null)
                throw new Exception("Pessoa não encontrada");

            // regra importante
            await _transacaoRepository.DeleteByPessoaId(id);

            await _pessoaRepository.Delete(id);
        }

        public async Task<List<PessoaDTO>> Listar()
        {
            var pessoas = await _pessoaRepository.GetAll();

            return pessoas.Select(p => new PessoaDTO
            {
                Id = p.Id,
                Nome = p.Nome,
                Idade = p.Idade
            }).ToList();
        }

        public async Task<PessoaDTO> ObterPorId(int id)
        {
            var pessoa = await _pessoaRepository.GetById(id);

            if (pessoa == null)
                throw new Exception("Pessoa não encontrada");

            return new PessoaDTO
            {
                Id = pessoa.Id,
                Nome = pessoa.Nome,
                Idade = pessoa.Idade
            };
        }
    }
}
