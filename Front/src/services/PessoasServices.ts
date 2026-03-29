import api from './api';


export interface Pessoa {
  id?: number;
  nome: string;
  idade: number;
}

export const pessoaService = {
 

  cadastrar: async (pessoa: Pessoa) => {
    const response = await api.post<Pessoa>('/pessoas', pessoa);
    return response.data;
  },

 excluir: async (id: number) => {
    const response = await api.delete(`/pessoas/${id}`);
    return response.data;
  },

  listarTodas: async () => {
    const response = await api.get<Pessoa[]>('/pessoas');
    return response.data;
  },

  atualizar: async (id: number, pessoa: Pessoa) => {
    const response = await api.put(`/pessoas/${id}`, pessoa);
    return response.data;
  },

};