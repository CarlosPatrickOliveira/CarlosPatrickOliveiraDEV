import React, { useState, useEffect } from 'react';
import { Popover, Tooltip } from 'antd';
import config from '../../../../../package.json';
import { sistemaService } from '../../../../services/VersaoSistema'; // Ajuste o caminho do import
import { StyledInfoCircleOutlined  } from './styled';


const VersaoSistema = () => {
  const [versaoBackend, setVersaoBackend] = useState<string | undefined>();

  useEffect(() => {
    const fetchVersao = async () => {
      try {
       
        const response = await sistemaService.getVersaoSistema();
        setVersaoBackend(response.data); 
      } catch (error) {
        console.error("Erro ao obter a versão do backend:", error);
        setVersaoBackend("Indisponível");
      }
    };

    fetchVersao();
  }, []);

  const content = (
    <div>
      <p><strong>Cliente:</strong>  {config.version}</p>
      <p><strong>Servidor:</strong> {versaoBackend || 'Carregando...'}</p>
    </div>
  );

  return (
    <Popover 
      placement="bottomRight"
      trigger="click" 
      title="Versão do Sistema" 
      content={content}
    >
      <Tooltip placement="left" title="Informações da Versão">
        <StyledInfoCircleOutlined style={{ cursor: 'pointer', fontSize: '18px' }} />
      </Tooltip>
    </Popover>
  );
}

export default VersaoSistema;