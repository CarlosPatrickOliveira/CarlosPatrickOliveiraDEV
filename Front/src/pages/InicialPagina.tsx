import React from 'react';
import { Typography, Row, Col, Card, Divider, Button, Space } from 'antd';
import { 
  UserOutlined, 
  SolutionOutlined, 
  RocketOutlined, 
  CheckCircleOutlined,
  BarChartOutlined,
  DoubleRightOutlined
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar/navbar';

const { Title, Paragraph, Text } = Typography;

const Home: React.FC = () => {
  return (
<div style={{ padding: '24px' }}>
        <Navbar></Navbar>
      <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Seção de Boas-Vindas */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <RocketOutlined style={{ fontSize: '48px', color: '#0054A5', marginBottom: '16px' }} />
          <Title>Sistema de Gestão Financeira </Title>
          <Paragraph style={{ fontSize: '18px', color: '#595959' }}>
            Uma plataforma robusta para controle de transações, gestão de pessoas e análise de categorias.
          </Paragraph>
          <Space size="middle">
            <Link to="/cadastro-pessoas">
              {/* <Button type="primary" size="large" icon={<DoubleRightOutlined />}>
                Começar agora
              </Button> */}
            </Link>
          </Space>
        </div>

        <Divider>O que você pode fazer?</Divider>

     <Row gutter={[24, 24]} style={{ marginTop: '40px' }}>
  
  {/* Card: Gestão de Pessoas */}
  <Col xs={24} md={8}>
    <Link to="/cadastro-pessoas" style={{ textDecoration: 'none' }}>
      <Card 
        hoverable 
        style={{ textAlign: 'center', height: '100%', borderTop: '4px solid #0054A5' }}
      >
        <UserOutlined style={{ fontSize: '32px', color: '#0054A5' }} />
        <Title level={4} style={{ marginTop: '16px' }}>Gestão de Pessoas</Title>
        <Paragraph type="secondary">
          Cadastre e gerencie usuários. O sistema valida automaticamente restrições de idade para transações financeiras.
        </Paragraph>
      </Card>
    </Link>
  </Col>

  {/* Card: Cadastro de Transações */}
  <Col xs={24} md={8}>
    <Link to="/cadastro-transacoes" style={{ textDecoration: 'none' }}>
      <Card 
        hoverable 
        style={{ textAlign: 'center', height: '100%', borderTop: '4px solid #13c2c2' }}
      >
        <SolutionOutlined style={{ fontSize: '32px', color: '#13c2c2' }} />
        <Title level={4} style={{ marginTop: '16px' }}>Cadastro de Transações</Title>
        <Paragraph type="secondary">
          Registre receitas e despesas com filtros inteligentes por categoria e tipo de operação.
        </Paragraph>
      </Card>
    </Link>
  </Col>

  {/* Card: Análise de Totais */}
  <Col xs={24} md={8}>
    <Link to="/consulta-totais-categoria" style={{ textDecoration: 'none' }}>
      <Card 
        hoverable 
        style={{ textAlign: 'center', height: '100%', borderTop: '4px solid #52c41a' }}
      >
        <BarChartOutlined style={{ fontSize: '32px', color: '#52c41a' }} />
        <Title level={4} style={{ marginTop: '16px' }}>Análise de Totais</Title>
        <Paragraph type="secondary">
          Visualize saldos líquidos e resumos financeiros consolidados por categoria em tempo real.
        </Paragraph>
      </Card>
    </Link>
  </Col>

</Row>

        {/* Rodapé de Status */}
        <div style={{ marginTop: '80px', textAlign: 'center', background: '#f0f2f5', padding: '24px', borderRadius: '8px' }}>
          <Text type="secondary">
            <CheckCircleOutlined style={{ color: '#52c41a', marginRight: '8px' }} />
            Sistema conectado à WebApi .NET | Frontend em React & TypeScript
          </Text>
        </div>

      </div>
   </div>
  );
};

export default Home;