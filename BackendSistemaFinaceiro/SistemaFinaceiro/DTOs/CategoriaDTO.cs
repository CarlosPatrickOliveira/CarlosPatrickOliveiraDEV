using SistemaFinanceiro.Domain.Enuns;
using System.ComponentModel.DataAnnotations;

namespace SistemaFinanceiro.DTOs
{
    public class CategoriaDTO
    {

        public int Id { get; set; }

        [MaxLength(400, ErrorMessage = "A descrição tem que ter no maximo 400 caracteres")]
        public string? Descricao { get; set; }
        public FinalidadeCategoria Finalidade { get; set; }
   }
}
