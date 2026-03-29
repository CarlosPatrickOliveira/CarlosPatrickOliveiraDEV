import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Modal, Form, Input, InputNumber, Popconfirm, message, Card } from 'antd';
import { EditOutlined, DeleteOutlined, UserAddOutlined, UserOutlined } from '@ant-design/icons';
import Navbar from '../components/layout/Navbar/navbar';

// Importando o service e a interface que você criou
import { pessoaService, Pessoa } from '../services/PessoasServices'; 

const CadastroPessoas: React.FC = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null); // Alterado para number
  const [loading, setLoading] = useState(false);
  const [dados, setDados] = useState<Pessoa[]>([]);

  // Carrega os dados ao montar o componente
  useEffect(() => {
    fetchPessoas();
  }, []);

  // GET: Lista todas as pessoas da API
  const fetchPessoas = async () => {
    setLoading(true);
    try {
      const lista = await pessoaService.listarTodas();
      setDados(lista);
    } catch (error) {
      message.error("Erro ao carregar dados do servidor.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const showModal = (record?: Pessoa) => {
    if (record && record.id) {
      setEditingId(record.id);
      form.setFieldsValue(record);
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  // POST / PUT: Salva ou Edita
  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      
      if (editingId) {
        // Lógica de Atualização
        await pessoaService.atualizar(editingId, values);
        message.success(`Cadastro de ${values.nome} atualizado!`);
      } else {
        // Lógica de Novo Cadastro
        await pessoaService.cadastrar(values);
        message.success("Nova pessoa cadastrada com sucesso!");
      }
      
      setIsModalVisible(false);
      fetchPessoas(); // Recarrega a lista após salvar
    } catch (error) {
      message.error("Erro ao salvar informações.");
    } finally {
      setLoading(false);
    }
  };

  // DELETE: Remove do banco
  const handleDelete = async (id: number) => {
    try {
      setLoading(true);
      await pessoaService.excluir(id);
      message.success("Registro removido com sucesso.");
      fetchPessoas(); // Recarrega a lista após excluir
    } catch (error) {
      message.error("Não foi possível excluir o registro.");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { 
      title: 'ID', 
      dataIndex: 'id', 
      key: 'id', 
      width: '10%' 
    },
    { 
      title: 'Nome', 
      dataIndex: 'nome', 
      key: 'nome', 
      sorter: (a: Pessoa, b: Pessoa) => a.nome.localeCompare(b.nome) 
    },
    { 
      title: 'Idade', 
      dataIndex: 'idade', 
      key: 'idade', 
      width: '15%',
      render: (idade: number) => `${idade} anos`
    },
    {
      title: 'Ações',
      key: 'acoes',
      width: '15%',
      render: (_: any, record: Pessoa) => (
        <Space size="middle">
          <Button 
            icon={<EditOutlined />} 
            onClick={() => showModal(record)} 
            title="Editar"
          />
          <Popconfirm
            title="Tem certeza?"
            description="Isso apagará permanentemente os dados desta pessoa."
            onConfirm={() => handleDelete(record.id!)}
            okText="Sim"
            cancelText="Não"
          >
            <Button danger icon={<DeleteOutlined />} title="Excluir" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar />
      
      <div style={{ marginBottom: '24px' }}></div>
      
      <Card 
        title={
          <span>
            <UserOutlined style={{ marginRight: 8, color: '#0054A5' }} /> 
            Gerenciamento de Pessoas
          </span>
        }
        extra={
          <Button type="primary" icon={<UserAddOutlined />} onClick={() => showModal()}>
            Nova Pessoa
          </Button>
        }
      >
        <Table 
          dataSource={dados} 
          columns={columns} 
          rowKey="id" 
          loading={loading}
          pagination={{ pageSize: 8 }}
          bordered
        />
      </Card>

      <Modal
        title={editingId ? "Editar Pessoa" : "Novo Cadastro"}
        open={isModalVisible}
        onOk={handleOk}
        onCancel={() => setIsModalVisible(false)}
        confirmLoading={loading}
        okText="Salvar"
        cancelText="Cancelar"
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="nome"
            label="Nome Completo"
            rules={[
              { required: true, message: 'Por favor, insira o nome' },
              { max: 200, message: 'Máximo 200 caracteres' }
            ]}
          >
            <Input placeholder="Ex: João Silva" />
          </Form.Item>
          
          <Form.Item
            name="idade"
            label="Idade"
            rules={[{ required: true, message: 'Insira a idade' }]}
          >
            <InputNumber min={0} max={120} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CadastroPessoas;