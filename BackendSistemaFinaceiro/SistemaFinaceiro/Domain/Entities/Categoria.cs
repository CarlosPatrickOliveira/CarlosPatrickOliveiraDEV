using SistemaFinanceiro.Domain.Enuns;

namespace SistemaFinanceiro.Domain.Entities
{
    public class Categoria
    {
        public int Id { get; set; }
        public string? Descricao { get; set; }
        public FinalidadeCategoria Finalidade { get; set; }
    }

}
