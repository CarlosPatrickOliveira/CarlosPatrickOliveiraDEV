using System.ComponentModel.DataAnnotations;

namespace SistemaFinanceiro.DTOs
{
    public class PessoaDTO
    {
        public int Id { get; set; }

        [MaxLength(200, ErrorMessage = "O nome não pode ter mais de 200 caracteres.")]
        public string? Nome { get; set; }
        public int Idade { get; set; }
    }
 
}
