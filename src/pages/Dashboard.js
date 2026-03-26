import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, Table } from 'antd'
import {
  UserOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons'
import { getUserList } from '../services/userService'

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    admin: 0,
    editor: 0,
    user: 0,
    active: 0,
    inactive: 0,
  })
  const [recentUsers, setRecentUsers] = useState([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const users = await getUserList()

    // 统计数据
    const admin = users.filter(u => u.role === '管理员').length
    const editor = users.filter(u => u.role === '编辑').length
    const user = users.filter(u => u.role === '普通用户').length
    const active = users.filter(u => u.status === '启用').length
    const inactive = users.filter(u => u.status === '禁用').length

    setStats({
      total: users.length,
      admin,
      editor,
      user,
      active,
      inactive,
    })

    // 最近5条用户
    setRecentUsers(users.slice(-5).reverse())
  }

  const columns = [
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '邮箱', dataIndex: 'email', key: 'email' },
    { title: '角色', dataIndex: 'role', key: 'role' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: status => (
        <span style={{ color: status === '启用' ? '#52c41a' : '#ff4d4f' }}>{status}</span>
      ),
    },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
  ]

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>仪表盘</h2>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总用户数"
              value={stats.total}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="管理员"
              value={stats.admin}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="启用用户"
              value={stats.active}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="禁用用户"
              value={stats.inactive}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="最近添加的用户" style={{ marginTop: 16 }}>
        <Table
          columns={columns}
          dataSource={recentUsers}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Card>
    </div>
  )
}

export default Dashboard
