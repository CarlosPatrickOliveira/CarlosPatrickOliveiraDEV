import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Menu/menu';


import CadastroPessoas from './pages/CadastroPessoas';
import CadastroCategorias from './pages/CadastroCategoria';
import CadastroTransacoes from './pages/CadastroTransacoes';

import ConsultaTotaisPessoas from './pages/ConsultaTotaisPessoas';
import ConsultaTotaisCategoria from './pages/ConsultaTotaisCategoria';
import IncialPagina from './pages/InicialPagina'




function Rota() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex' }}>
        <Header /> 
        <main style={{ flex: 1, padding: '20px' }}>
          <Routes>
            <Route path="/" element={<IncialPagina />}/>
            <Route path="/home" element={<IncialPagina />}/>
            <Route path="/cadastro-pessoas" element={<CadastroPessoas />} />
            <Route path="/cadastro-categoria" element={<CadastroCategorias />} />
            <Route path="/cadastro-transacoes" element={<CadastroTransacoes />} />
            <Route path="/consulta-totais-categoria" element={<ConsultaTotaisCategoria/>} />
            <Route path="/consulta-totais-pessoas" element={<ConsultaTotaisPessoas/>} />
          
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default Rota;
