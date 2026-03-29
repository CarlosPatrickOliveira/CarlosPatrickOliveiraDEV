using SistemaFinanceiro.Domain.Enuns;
using System.ComponentModel.DataAnnotations;

namespace SistemaFinanceiro.DTOs
{
    public class TransacaoDTO
    {
           public int Id { get; set; }

            [MaxLength(400, ErrorMessage = "A descrição tem que ter no maximo 400 caracteres")]
            public string? Descricao { get; set; }
            public decimal Valor { get; set; }
            public TipoTransacao Tipo { get; set; }
            public int CategoriaId { get; set; }
            public int PessoaId { get; set; }
    }
}
