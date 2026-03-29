import React from 'react';
import { Row, Col, Typography, Popover } from 'antd'; // Adicionado Popover
// Importe os componentes necessários
import { HeaderCustom, ListTitle } from './styled'; // Substitua pelo caminho correto dos seus estilos
// Importe o componente e o ícone do VersaoSistema
import VersaoSistema from './VersaoSistema/versaoSistema';


const Navbar = () => {
  const { Text } = Typography;


 

  return (
    <>
      <HeaderCustom>
  <Row 
    justify="start"   // Garante que comece na esquerda
    align="middle"    // Garante que o ícone e o texto fiquem na mesma altura
    gutter={[8, 0]}   // Ajuste o 8 para aumentar ou diminuir o espaço entre eles
    style={{ width: '100%' }}
  >
    <Col>
      <ListTitle style={{ margin: 0 }}>
        Sistema Gestão Financeira
      </ListTitle>
    </Col>

    <Col>
      <VersaoSistema />
    </Col>
  </Row>
</HeaderCustom>
    </>
  );
};

export default Navbar;
