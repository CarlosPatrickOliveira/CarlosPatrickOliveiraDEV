import React, { useState, useEffect } from 'react';
import { Table, Card, Row, Col, Statistic, Typography, Divider, Tag, message } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, WalletOutlined, BarChartOutlined } from '@ant-design/icons';
import Navbar from '../components/layout/Navbar/navbar';

// Importando o service
import { relatorioService, TotalCategoria } from '../services/RelatoriosServices';

const { Title } = Typography;

// Interface ajustada para o padrão que vem da sua API


const ConsultaTotaisCategoria: React.FC = () => {
  const [dados, setDados] = useState<TotalCategoria[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTotais();
  }, []);

  const fetchTotais = async () => {
    setLoading(true);
    try {
      const response = await relatorioService.obterTotaisPorCategoria();
      setDados(response);
    } catch (error) {
      console.error("Erro ao carregar categorias:", error);
      message.error("Erro ao buscar dados do servidor.");
    } finally {
      setLoading(false);
    }
  };

  // Lógica para evitar duplicidade caso o banco já envie uma linha "TOTAL GERAL"
  // Filtramos apenas as categorias reais para calcular os cards do topo
  const dadosFiltrados = dados.filter(item => item.descricao !== 'TOTAL GERAL');

  const geralReceitas = dadosFiltrados.reduce((acc, curr) => acc + (Number(curr.totalReceita) || 0), 0);
  const geralDespesas = dadosFiltrados.reduce((acc, curr) => acc + (Number(curr.totalDespesa) || 0), 0);
  const geralSaldo = geralReceitas - geralDespesas;

  const columns = [
    {
      title: 'Categoria',
      dataIndex: 'descricao',
      key: 'descricao',
      render: (text: string) => <b>{text}</b>,
    },
    {
      title: 'Total Receitas',
      dataIndex: 'totalReceita', // Ajustado para singular
      key: 'totalReceita',
      align: 'right' as const,
      render: (val: number) => (
        <span style={{ color: '#3f8600' }}>
          {(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </span>
      ),
    },
    {
      title: 'Total Despesas',
      dataIndex: 'totalDespesa', // Ajustado para singular
      key: 'totalDespesa',
      align: 'right' as const,
      render: (val: number) => (
        <span style={{ color: '#cf1322' }}>
          {(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </span>
      ),
    },
    {
      title: 'Saldo Líquido',
      dataIndex: 'saldo',
      key: 'saldo',
      align: 'right' as const,
      render: (val: number) => (
        <Tag color={(val || 0) >= 0 ? 'green' : 'red'} style={{ fontWeight: 'bold' }}>
          {(val || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </Tag>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <Navbar />
      <div style={{ padding: '24px' }}>
        <Title level={2}>
          <BarChartOutlined /> Consultar por Categoria
        </Title>
        <Divider />

        <Row gutter={16} style={{ marginBottom: '24px' }}>
          <Col span={8}>
            <Card bordered={false} hoverable loading={loading}>
              <Statistic
                title="Receita Total"
                value={geralReceitas}
                precision={2}
                valueStyle={{ color: '#3f8600' }}
                prefix={<ArrowUpOutlined />}
                suffix="R$"
              />
            </Card>
          </Col>
          <Col span={8}>
            <Card bordered={false} hoverable loading={loading}>
              <Statistic
                title="Despesa Total"
                value={geralDespesas}
                precision={2}
                valueStyle={{ color: '#cf1322' }}
                prefix={<ArrowDownOutlined />}
                suffix="R$"
              />
            </Card>
          </Col>
          <Col span={8}>
            <Card bordered={false} hoverable loading={loading}>
              <Statistic
                title="Saldo Líquido Geral"
                value={geralSaldo}
                precision={2}
                valueStyle={{ color: geralSaldo >= 0 ? '#0054A5' : '#cf1322' }}
                prefix={<WalletOutlined />}
                suffix="R$"
              />
            </Card>
          </Col>
        </Row>

        <Table
          dataSource={dados}
          columns={columns}
          rowKey={(record) => record.id || record.descricao} // Garante uma chave única
          loading={loading}
          pagination={false}
          bordered
          // Mantemos o Summary para exibir o rodapé na tabela também
          summary={() => (
            <Table.Summary fixed>
              <Table.Summary.Row style={{ background: '#fafafa', fontWeight: 'bold' }}>
                <Table.Summary.Cell index={0}>TOTAL GERAL</Table.Summary.Cell>
                <Table.Summary.Cell index={1} align="right">
                  <span style={{ color: '#3f8600' }}>
                    {geralReceitas.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={2} align="right">
                  <span style={{ color: '#cf1322' }}>
                    {geralDespesas.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={3} align="right">
                   <Tag color={geralSaldo >= 0 ? 'blue' : 'volcano'} style={{ fontWeight: 'bold' }}>
                    {geralSaldo.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                   </Tag>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </div>
    </div>
  );
};

export default ConsultaTotaisCategoria;