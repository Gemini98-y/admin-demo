import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, Select, message, Space, Switch } from 'antd'
import { getUserList, addUser, updateUser, deleteUser } from '../services/userService'

const { Option } = Select

function UserManage() {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [searchText, setSearchText] = useState('')
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [form] = Form.useForm()

  // 加载用户列表
  const loadUsers = async () => {
    setLoading(true)
    const data = await getUserList()
    setUsers(data)
    setFilteredUsers(data)
    setLoading(false)
  }

  useEffect(() => {
    loadUsers()
  }, [])

  // 搜索过滤
  useEffect(() => {
    if (searchText === '') {
      setFilteredUsers(users)
    } else {
      const filtered = users.filter(
        user => user.name.includes(searchText) || user.email.includes(searchText)
      )
      setFilteredUsers(filtered)
    }
  }, [searchText, users])

  // 打开新增/编辑弹窗
  const openModal = (user = null) => {
    setEditingUser(user)
    if (user) {
      form.setFieldsValue(user)
    } else {
      form.resetFields()
    }
    setModalVisible(true)
  }

  // 保存用户
  const handleSave = async () => {
    try {
      const values = await form.validateFields()
      if (editingUser) {
        await updateUser(editingUser.id, values)
        message.success('编辑成功')
      } else {
        await addUser(values)
        message.success('添加成功')
      }
      setModalVisible(false)
      loadUsers()
    } catch (error) {
      console.error('保存失败', error)
    }
  }

  // 删除用户
  const handleDelete = async id => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个用户吗？',
      onOk: async () => {
        await deleteUser(id)
        message.success('删除成功')
        loadUsers()
      },
    })
  }

  // 切换状态
  const handleStatusChange = async (id, checked) => {
    const newStatus = checked ? '启用' : '禁用'
    await updateUser(id, { status: newStatus })
    message.success(`已${newStatus}`)
    loadUsers()
  }

  // 表格列定义
  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '邮箱', dataIndex: 'email', key: 'email' },
    { title: '角色', dataIndex: 'role', key: 'role' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => (
        <Switch
          checked={status === '启用'}
          checkedChildren="启用"
          unCheckedChildren="禁用"
          onChange={checked => handleStatusChange(record.id, checked)}
        />
      ),
    },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => openModal(record)}>
            编辑
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>
            删除
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div
        style={{
          marginBottom: 16,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h2>用户管理</h2>
        <div>
          <Input.Search
            placeholder="按姓名或邮箱搜索"
            style={{ width: 250, marginRight: 16 }}
            onSearch={value => setSearchText(value)}
            onChange={e => setSearchText(e.target.value)}
            allowClear
          />
          <Button type="primary" onClick={() => openModal()}>
            新增用户
          </Button>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={filteredUsers}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
        okText="保存"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱' },
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item name="role" label="角色" rules={[{ required: true, message: '请选择角色' }]}>
            <Select placeholder="请选择角色">
              <Option value="管理员">管理员</Option>
              <Option value="编辑">编辑</Option>
              <Option value="普通用户">普通用户</Option>
            </Select>
          </Form.Item>
          <Form.Item name="status" label="状态" rules={[{ required: true, message: '请选择状态' }]}>
            <Select placeholder="请选择状态">
              <Option value="启用">启用</Option>
              <Option value="禁用">禁用</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default UserManage
