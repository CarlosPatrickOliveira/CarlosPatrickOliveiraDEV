import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, Card, Tag, InputNumber, message } from 'antd';
import { TransactionOutlined, PlusOutlined } from '@ant-design/icons';
import Navbar from '../components/layout/Navbar/navbar';


import { transacaoService, TransacaoDTO } from '../services/CadastroTransacoesServices';
import { pessoaService, Pessoa } from '../services/PessoasServices';
import { categoriaService, Categoria } from '../services/CadastroCategoriaServices';

const { Option } = Select;

const CadastroTransacoes: React.FC = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  

  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]); 
  const [transacoes, setTransacoes] = useState<TransacaoDTO[]>([]);

  const [tipoSelecionado, setTipoSelecionado] = useState<number | null>(null);
  const [pessoaSelecionada, setPessoaSelecionada] = useState<Pessoa | null>(null);

  useEffect(() => {
    carregarDependencias();
  }, []);

  const carregarDependencias = async () => {
    setLoading(true);
    try {
      const [resPessoas, resCategorias, resTransacoes] = await Promise.all([
        pessoaService.listarTodas(),
        categoriaService.listarTodas(),
        transacaoService.listarTodas()
      ]);

      setPessoas(resPessoas);
      setCategorias(resCategorias);
      setTransacoes(resTransacoes);
    } catch (error) {
      message.error("Erro ao carregar dados do servidor.");
    } finally {
      setLoading(false);
    }
  };

  const handlePessoaChange = (value: number) => {
    const pessoa = pessoas.find(p => p.id === value) || null;
    setPessoaSelecionada(pessoa);
    
    if (pessoa && pessoa.idade < 18) {
      form.setFieldsValue({ tipo: 2 }); 
      setTipoSelecionado(2);
      message.info("Menores de 18 anos só podem registrar Despesas.");
    } else {
      form.setFieldsValue({ tipo: undefined, categoriaId: undefined });
      setTipoSelecionado(null);
    }
  };

  const handleCreate = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      await transacaoService.criar(values);
      
      message.success("Transação registrada!");
      setIsModalVisible(false);
      form.resetFields();
      setTipoSelecionado(null);
      carregarDependencias(); 
    } catch (error) {
      message.error("Erro ao salvar transação. Verifique os dados.");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { title: 'Descrição', dataIndex: 'descricao', key: 'descricao' },
    { 
      title: 'Pessoa', 
      dataIndex: 'pessoaId', 
      render: (id: number) => pessoas.find(p => p.id === id)?.nome || `ID: ${id}`
    },
    { 
      title: 'Categoria', 
      dataIndex: 'categoriaId', 
      render: (id: number) => categorias.find(c => c.id === id)?.descricao || `ID: ${id}`
    },
    { 
      title: 'Valor', 
      dataIndex: 'valor', 
      render: (v: number) => `R$ ${v.toLocaleString('pt-BR', {minimumFractionDigits: 2})}` 
    },
   { 
  title: 'Tipo Transação', 
  dataIndex: 'tipo', 
  key: 'tipo',
  render: (tipo: any) => {
    // 1 = Despesa, 2 = Receita
    const valorSaneado = Number(tipo);
    
    if (valorSaneado === 1) {
      return <Tag color="red">DESPESA</Tag>;
    } else if (valorSaneado === 2) {
      return <Tag color="green">RECEITA</Tag>;
    }
    
    return <Tag color="default">N/A</Tag>;
  }
},
 ];

  return (
    <div style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '24px' }}>
        <Card 
          title={<span><TransactionOutlined style={{color: '#0054A5', marginRight: 8}} /> Histórico de Transações</span>}
          extra={
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)}>
              Nova Transação
            </Button>
          }
        >
          <Table 
            dataSource={transacoes} 
            columns={columns} 
            rowKey="id" 
            loading={loading}
          />
        </Card>

        <Modal 
          title="Nova Transação" 
          open={isModalVisible} 
          onOk={handleCreate} 
          onCancel={() => setIsModalVisible(false)} 
          confirmLoading={loading}
          width={600}
        >
          <Form form={form} layout="vertical">
            <Form.Item name="pessoaId" label="Pessoa" rules={[{ required: true, message: 'Selecione a pessoa' }]}>
              <Select onChange={handlePessoaChange} placeholder="Selecione a pessoa">
                {pessoas.map(p => (
                  <Option key={p.id} value={p.id}>{p.nome} ({p.idade} anos)</Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="tipo" label="Tipo de Transação" rules={[{ required: true }]}>
              <Select 
                onChange={(v) => { setTipoSelecionado(v); form.setFieldsValue({ categoriaId: undefined }); }}
                disabled={!!pessoaSelecionada && pessoaSelecionada.idade < 18}
                placeholder="Selecione o tipo"
              >
                
                <Option value={1}>Despesa</Option>
                <Option value={2}>Receita</Option>
              </Select>
            </Form.Item>

            <Form.Item name="categoriaId" label="Categoria" rules={[{ required: true }]}>
              <Select placeholder="Selecione a categoria" disabled={!tipoSelecionado}>
                {categorias
                  .filter(c => {
                    const finalidadeStr = String(c.finalidade);
                    return finalidadeStr === String(tipoSelecionado) || finalidadeStr === '3';
                  })
                  .map(c => <Option key={c.id} value={c.id}>{c.descricao}</Option>)
                }
              </Select>
            </Form.Item>

            <Form.Item name="descricao" label="Descrição" rules={[{ required: true, max: 400 }]}>
              <Input.TextArea placeholder="Ex: Pagamento mensal" />
            </Form.Item>

            <Form.Item name="valor" label="Valor" rules={[{ required: true, message: 'Insira o valor' }]}>
               <InputNumber 
              style={{ width: '100%' }} 
              min={0} 
              step={0.01} 
              placeholder="0,00"
               />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </div>
  );
};

export default CadastroTransacoes;