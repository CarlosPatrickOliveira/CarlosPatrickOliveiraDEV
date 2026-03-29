# 💰 Sistema Financeiro Fullstack

Aplicação completa para controle financeiro com backend em .NET e frontend em React, permitindo gerenciamento de pessoas, categorias, transações e geração de relatórios.

---

## 🚀 Tecnologias

### 🔹 Backend
- .NET 8
- Entity Framework Core
- SQL Server
- Arquitetura em camadas (Controller, Service, Repository)

### 🔹 Frontend
- React
- TypeScript
- Axios (consumo da API)

---

## 📦 Funcionalidades

### 👤 Pessoas
- Criar pessoa
- Editar pessoa
- Excluir pessoa (com cascade delete das transações)
- Listar pessoas

### 🗂️ Categorias
- Criar categoria
- Listar categorias
- Tipos:
  - Receita
  - Despesa
  - Ambas

### 💸 Transações
- Criar transação
- Listar transações
- Regras:
  - Menores de idade só podem ter despesas
  - Categoria deve respeitar o tipo da transação

### 📊 Relatórios
- Totais por pessoa
- Totais por categoria
- Total geral (receitas, despesas e saldo)

---
## 🧠 Regras de Negócio

- Pessoa menor de 18 anos não pode ter receita
- Categoria deve ser compatível com o tipo da transação
- Ao excluir uma pessoa, todas suas transações são removidas automaticamente
- O saldo é calculado como:
  
  ```text
  Saldo = Receita - Despesa
---

## ⚙️ Como rodar o projeto

### 🔹 Backend

```bash
cd BackendSistemaFinanceiro
dotnet run

### 🔹 Frontend 
cd Front
npm install
npm start