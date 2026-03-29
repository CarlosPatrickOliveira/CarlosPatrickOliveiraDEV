import styled from 'styled-components';
import { Layout } from 'antd';
import { Breadcrumb } from 'antd';


const { Header } = Layout;


export const HeaderCustom = styled(Header)`
  background-color: #052b4e;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 7px;
  margin-top: -45px;
  margin-left: -45px;
  width: 105%;
  box-shadow: 0px 0px 2px 1px rgba(0, 0, 0, 0.2);
  color: white;
`;

export const ListTitle = styled.h1` 
    color: #fff; 
    margin-right: 60em;
    font-size: 25px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis; 
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    flex: 1;
`;

export const StyleBreadcrumb = styled(Breadcrumb)`
    display: flex;
    margin-left: 15px;
    align-items: center;
    height: 42px;
    line-height: 40px;
    font-size: 1.5rem;
    color: #1890ff;
    font-size: 12px;
    
`;