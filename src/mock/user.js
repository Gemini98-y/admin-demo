import Mock from 'mockjs'

// 生成50条模拟用户数据
const users = Mock.mock({
  'list|50': [
    {
      'id|+1': 1,
      name: '@cname',
      email: '@email',
      'role|1': ['管理员', '编辑', '普通用户'],
      'status|1': ['启用', '禁用'],
      createTime: '@date("yyyy-MM-dd")',
    },
  ],
}).list

export default users
