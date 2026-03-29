import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, Card, Tag, Typography, message } from 'antd';
import { PlusOutlined, ApartmentOutlined } from '@ant-design/icons';
import Navbar from '../components/layout/Navbar/navbar';
import { categoriaService, Categoria } from '../services/CadastroCategoriaServices'; // Importação do Service

const { Option } = Select;

const CadastroCategorias: React.FC = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  // Carrega as categorias ao iniciar
  useEffect(() => {
    fetchCategorias();
  }, []);

  // GET: Busca dados da WebApi
  const fetchCategorias = async () => {
    setLoading(true);
    try {
      const data = await categoriaService.listarTodas();
      setCategorias(data);
    } catch (error) {
      message.error("Erro ao carregar categorias do servidor.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // POST: Envia nova categoria para o C#/.Net
  const handleCreate = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      await categoriaService.cadastrar(values);
      
      message.success("Categoria criada com sucesso!");
      setIsModalVisible(false);
      form.resetFields();
      fetchCategorias(); // Atualiza a tabela
    } catch (error) {
      message.error("Erro ao salvar categoria.");
      console.error("Erro na operação:", error);
    } finally {
      setLoading(false);
    }
  };

 const columns = [
  {
    title: 'Identificador',
    dataIndex: 'id',
    key: 'id',
    width: '20%',
  },
  {
    title: 'Descrição',
    dataIndex: 'descricao',
    key: 'descricao',
  },
  {
    title: 'Finalidade',
    dataIndex: 'finalidade',
    key: 'finalidade',
    width: '20%',
    render: (finalidade: number | string) => {
     
      const mapeamento: Record<string, { label: string; color: string }> = {
        '1': { label: 'DESPESA', color: 'volcano' },
        '2': { label: 'RECEITA', color: 'green' },
        '3': { label: 'AMBAS', color: 'blue' },
      };

      const chave = String(finalidade);
      const configuracao = mapeamento[chave] || { label: 'N/A', color: 'default' };

      return (
        <Tag color={configuracao.color}>
          {configuracao.label}
        </Tag>
      );
    },
  },
];

  return (
    <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '24px' }}>
        <Card
          title={
            <span>
              <ApartmentOutlined style={{ marginRight: 8, color: '#0054A5' }} />
              Categorias de Transação
            </span>
          }
          extra={
            <Button 
              type="primary" 
              icon={<PlusOutlined />} 
              onClick={() => setIsModalVisible(true)}
            >
              Nova Categoria
            </Button>
          }
        >
          <Table 
            dataSource={categorias} 
            columns={columns} 
            rowKey="id" 
            loading={loading}
            bordered
          />
        </Card>

        <Modal
          title="Nova Categoria"
          open={isModalVisible}
          onOk={handleCreate}
          onCancel={() => setIsModalVisible(false)}
          okText="Salvar"
          cancelText="Cancelar"
          confirmLoading={loading}
          destroyOnClose
        >
          <Form form={form} layout="vertical">
            <Form.Item
              name="descricao"
              label="Descrição da Categoria"
              rules={[
                { required: true, message: 'Informe a descrição' },
                { max: 400, message: 'Máximo de 400 caracteres' }
              ]}
            >
              <Input.TextArea rows={3} placeholder="Ex: Pagamento de Fornecedores" />
            </Form.Item>

           <Form.Item
             name="finalidade"
             label="Finalidade"
             rules={[{ required: true, message: 'Selecione a finalidade' }]}
           >
             <Select placeholder="Selecione o tipo de uso">
                <Option value={1}>Despesa</Option>
                <Option value={2}>Receita</Option>
                <Option value={3}>Ambas</Option>
             </Select>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </div>
  );
};

export default CadastroCategorias;