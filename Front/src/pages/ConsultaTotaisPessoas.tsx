import React, { useState, useEffect } from 'react';
import { Table, Card, Row, Col, Statistic, Typography, Divider, message, Spin } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, CalculatorOutlined } from '@ant-design/icons';
import Navbar from '../components/layout/Navbar/navbar';


import { relatorioService, TotalPessoa } from '../services/RelatoriosServices';

const { Title } = Typography;



const PaginaFuncionalidades: React.FC = () => {
   const [dados, setDados] = useState<TotalPessoa[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchDados();
  }, []);

  const fetchDados = async () => {
    try {
      setLoading(true);
      const response = await relatorioService.obterTotaisPorPessoa();
      setDados(response);
      console.log(response)
    } catch (error) {
      console.error("Erro ao carregar relatório:", error);
      message.error("Não foi possível carregar os dados do servidor.");
    } finally {
      setLoading(false);
    }
  };

 


const totalGeralReceitas = dados
  .filter(item => item.nome !== 'TOTAL GERAL')
  .reduce((acc, obj) => acc + (Number(obj.totalReceita) || 0), 0);

const totalGeralDespesas = dados
  .filter(item => item.nome !== 'TOTAL GERAL')
  .reduce((acc, obj) => acc + (Number(obj.totalDespesa) || 0), 0);

const saldoLiquidoGeral = totalGeralReceitas - totalGeralDespesas;

console.log(totalGeralReceitas)
console.log(totalGeralDespesas)
console.log(saldoLiquidoGeral)

const columns = [
  { title: 'Nome', dataIndex: 'nome', key: 'nome' },
  { 
    title: 'Receitas (R$)', 
    dataIndex: 'totalReceita', // Ajustado para o singular
    render: (val: number) => <span style={{ color: '#3f8600' }}>{(val || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span> 
  },
  { 
    title: 'Despesas (R$)', 
    dataIndex: 'totalDespesa', // Ajustado para o singular
    render: (val: number) => <span style={{ color: '#cf1322' }}>{(val || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span> 
  },
  { 
    title: 'Saldo (R$)', 
    dataIndex: 'saldo', 
    render: (val: number) => (
      <b style={{ color: (val || 0) >= 0 ? '#3f8600' : '#cf1322' }}>
        {(val || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
      </b>
    )
  },
];

  return (
    <div style={{ padding: '24px' }}>
      <Navbar />
      <div style={{ padding: '24px' }}>
        <Title level={2}>Consulta de Totais por Pessoa</Title>
        <Divider />

        <Spin spinning={loading}>
          <Row gutter={16} style={{ marginBottom: '24px' }}>
            <Col span={8}>
              <Card bordered={false} hoverable>
                <Statistic
                  title="Total Geral Receitas"
                  value={totalGeralReceitas}
                  precision={2}
                  valueStyle={{ color: '#3f8600' }}
                  prefix={<ArrowUpOutlined />}
                  suffix="R$"
                />
              </Card>
            </Col>
            <Col span={8}>
              <Card bordered={false} hoverable>
                <Statistic
                  title="Total Geral Despesas"
                  value={totalGeralDespesas}
                  precision={2}
                  valueStyle={{ color: '#cf1322' }}
                  prefix={<ArrowDownOutlined />}
                  suffix="R$"
                />
              </Card>
            </Col>
            <Col span={8}>
              <Card bordered={false} hoverable>
                <Statistic
                  title="Saldo Líquido Geral"
                  value={saldoLiquidoGeral}
                  precision={2}
                  valueStyle={{ color: saldoLiquidoGeral >= 0 ? '#0054A5' : '#cf1322' }}
                  prefix={<CalculatorOutlined />}
                  suffix="R$"
                />
              </Card>
            </Col>
          </Row>

          <Table 
            dataSource={dados} 
            columns={columns} 
            rowKey="id" 
            pagination={false}
            bordered
            locale={{ emptyText: 'Nenhum dado financeiro encontrado.' }}
          />
        </Spin>
      </div>
    </div>
  );
};

export default PaginaFuncionalidades;