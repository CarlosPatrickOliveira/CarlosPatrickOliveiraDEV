using Microsoft.EntityFrameworkCore;
using SistemaFinanceiro.Domain.Entities;
using System.Reflection.Emit;

namespace SistemaFinanceiro.Infra.Data
{
    public class AppDbContext : DbContext
    {


        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Pessoa> Pessoas { get; set; }
        public DbSet<Categoria> Categorias { get; set; }
        public DbSet<Transacao> Transacoes { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // 🔥 Pessoa
            modelBuilder.Entity<Pessoa>(entity =>
            {
                entity.ToTable("Pessoa");

                entity.HasKey(p => p.Id);

                entity.Property(p => p.Id)
                    .ValueGeneratedOnAdd(); 

                entity.Property(p => p.Nome)
                    .IsRequired()
                    .HasMaxLength(200);

                entity.Property(p => p.Idade)
                    .IsRequired();
            });

            // 🔥 Categoria
            modelBuilder.Entity<Categoria>(entity =>
            {
                entity.ToTable("Categoria");

                entity.HasKey(c => c.Id);

                entity.Property(c => c.Descricao)
                    .IsRequired()
                    .HasMaxLength(400);

                entity.Property(c => c.Finalidade)
                    .IsRequired();
            });

            // 🔥 Transacao
            modelBuilder.Entity<Transacao>(entity =>
            {
                entity.ToTable("Transacao");

                entity.HasKey(t => t.Id);

                entity.Property(t => t.Descricao)
                    .HasMaxLength(400);

                entity.Property(t => t.Valor)
                    .IsRequired();

                entity.Property(t => t.Tipo)
                    .IsRequired();

                // FK Pessoa
                entity.HasOne<Pessoa>()
                    .WithMany()
                    .HasForeignKey(t => t.PessoaId)
                    .OnDelete(DeleteBehavior.Cascade);

                // FK Categoria
                entity.HasOne<Categoria>()
                    .WithMany()
                    .HasForeignKey(t => t.CategoriaId)
                    .OnDelete(DeleteBehavior.Restrict);
            });
        }
    }
}
