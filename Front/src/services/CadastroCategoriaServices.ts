import api from './api';


export interface Categoria {
  id?: string;
  descricao: string;
  finalidade: 'Despesa' | 'Receita' | 'Ambas';
}

export const categoriaService = {
  listarTodas: async () => {
    const response = await api.get('/categorias');
    return response.data;
  },
  
  cadastrar: async (categoria: Categoria) => {
  const response = await api.post('/categorias', categoria);
  return response.data;
},
  
};