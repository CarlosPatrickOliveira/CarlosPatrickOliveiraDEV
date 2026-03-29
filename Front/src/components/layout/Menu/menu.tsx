import React from 'react';
import { Menu, Affix } from 'antd';
import { Link } from 'react-router-dom';
import { StyleSider } from './styled';
import {
  FileDoneOutlined,
  UserOutlined,
  TagsOutlined,
  TransactionOutlined,
  SolutionOutlined,
  BarChartOutlined,
  HomeFilled,
} from '@ant-design/icons';

const { SubMenu } = Menu;

const MenuSide = () => {
 
  const linkStyle = { textDecoration: 'none' };

  return (
    <div>
      <Affix>
        <StyleSider collapsible defaultCollapsed width={220} collapsedWidth={60}>
          <Menu defaultSelectedKeys={['100']} mode="inline">
            <SubMenu
              key="900"
              title={
                <span>
                  <FileDoneOutlined style={{ fontSize: 20, color: '#0054A5' }} />
                  <span>Minha aplicação</span>
                </span>
              }
            >
               <Menu.Item key="901" icon={<HomeFilled/>}>
                <Link to="/Home" style={linkStyle}>
                  Inicio
                </Link>
              </Menu.Item>

              <Menu.Item key="902" icon={<UserOutlined />}>
                <Link to="/cadastro-pessoas" style={linkStyle}>
                  Cadastro de Pessoas
                </Link>
              </Menu.Item>

              <Menu.Item key="903" icon={<TagsOutlined />}>
                <Link to="/cadastro-Categoria" style={linkStyle}>
                  Cadastro de Categoria
                </Link>
              </Menu.Item>

              <Menu.Item key="904" icon={<TransactionOutlined />}>
                <Link to="/cadastro-transacoes" style={linkStyle}>
                  Cadastro de Transações
                </Link>
              </Menu.Item>

              <Menu.Item key="905" icon={<SolutionOutlined />}>
                <Link to="/consulta-totais-pessoas" style={linkStyle}>
                  Consultar Totais Pessoas
                </Link>
              </Menu.Item>

              <Menu.Item key="906" icon={<BarChartOutlined />}>
                <Link to="/consulta-totais-categoria" style={linkStyle}>
                  Consultar Totais Categoria
                </Link>
              </Menu.Item>
            </SubMenu>
          </Menu>
        </StyleSider>
      </Affix>
    </div>
  );
};

export default MenuSide;