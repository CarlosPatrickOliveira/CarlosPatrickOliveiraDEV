namespace SistemaFinanceiro.Domain.Results
{
    public class TotalPessoaResult
    {
        public int PessoaId { get; set; }
        public string? Nome { get; set; }
        public decimal TotalReceita { get; set; }
        public decimal TotalDespesa { get; set; }
    }
}
