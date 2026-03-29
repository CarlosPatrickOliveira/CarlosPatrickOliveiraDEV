import api from './api';

// Interface baseada no seu TransacaoDTO do C#
export interface TransacaoDTO {
  id?: number;
  descricao: string;
  valor: number;
  tipo: number; 
  pessoaId: number;
  categoriaId: number;
}

export const transacaoService = {
 
  listarTodas: async () => {
    const response = await api.get<TransacaoDTO[]>('/transacoes');
    return response.data;
  },


  criar: async (transacao: TransacaoDTO) => {
    const response = await api.post('/transacoes', transacao);
    return response.data;
  }
};