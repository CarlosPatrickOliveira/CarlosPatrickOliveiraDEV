import React from "react";
import { Layout as AntdLayout } from "antd";
import Navbar from "../Navbar/navbar";
import MenuSide from "../Menu/menu";
import { StyleContent } from "./styled";


interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <AntdLayout style={{ minHeight: '100vh' }}>
      <Navbar />
      <AntdLayout>
        <MenuSide />
        <AntdLayout style={{ background: '#f0f2f5' }}> 
          <StyleContent>
            {children} 
          </StyleContent>
        </AntdLayout>
      </AntdLayout>
    </AntdLayout>
  );
};

export default Layout;