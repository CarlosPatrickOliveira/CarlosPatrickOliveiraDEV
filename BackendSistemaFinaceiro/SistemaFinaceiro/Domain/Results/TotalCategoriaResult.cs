namespace SistemaFinanceiro.Domain.Results
{
    public class TotalCategoriaResult
    {
        public int CategoriaId { get; set; }
        public string? Descricao { get; set; }
        public decimal TotalReceita { get; set; }
        public decimal TotalDespesa { get; set; }
    }
}
