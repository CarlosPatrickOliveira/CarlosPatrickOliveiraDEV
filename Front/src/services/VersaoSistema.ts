import api from './api';

export const sistemaService = {
  getVersaoSistema: async () => {
   
    const response = await api.get<string>('/VersaoSistema'); 
    return response; 
  }
};