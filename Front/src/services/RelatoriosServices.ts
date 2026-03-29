import api from './api';


export interface TotalPessoa {
  pessoaId: number;  
  nome: string;
  totalReceita: number;  
  totalDespesa: number;  
  saldo: number;
}

export interface TotalCategoria {
  id: number;
  descricao: string;
  totalReceita: number; // No singular, conforme o log anterior
  totalDespesa: number; // No singular, conforme o log anterior
  saldo: number;
}





export const relatorioService = {

  obterTotaisPorPessoa: async () => {
    const response = await api.get('/relatorios/pessoas');
    return response.data;
  },

  obterTotaisPorCategoria: async () => {
    const response = await api.get<TotalCategoria[]>('/relatorios/categorias');
    return response.data;
  },
};
  