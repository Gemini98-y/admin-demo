import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Layout, Menu } from 'antd'
import 'antd/dist/reset.css'
import Dashboard from './pages/Dashboard'
import UserManage from './pages/UserManage'

const { Header, Content, Sider } = Layout

function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ color: 'white', fontSize: '20px', background: '#001529' }}>
          后台管理系统
        </Header>
        <Layout>
          <Sider width={200} style={{ background: '#fff' }}>
            <Menu mode="inline" defaultSelectedKeys={['1']} style={{ height: '100%' }}>
              <Menu.Item key="1">
                <Link to="/">仪表盘</Link>
              </Menu.Item>
              <Menu.Item key="2">
                <Link to="/users">用户管理</Link>
              </Menu.Item>
            </Menu>
          </Sider>
          <Content style={{ padding: '24px', background: '#f0f2f5' }}>
            <div style={{ background: '#fff', padding: '24px', borderRadius: '8px' }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/users" element={<UserManage />} />
              </Routes>
            </div>
          </Content>
        </Layout>
      </Layout>
    </BrowserRouter>
  )
}

export default App
