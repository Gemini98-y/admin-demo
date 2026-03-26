import axios from 'axios'
import users from '../mock/user'

// 获取用户列表
export const getUserList = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([...users])
    }, 500)
  })
}

// 新增用户
export const addUser = user => {
  return new Promise(resolve => {
    setTimeout(() => {
      const newUser = {
        ...user,
        id: Date.now(),
        createTime: new Date().toISOString().split('T')[0],
      }
      users.push(newUser)
      resolve(newUser)
    }, 500)
  })
}

// 编辑用户
export const updateUser = (id, updatedData) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const index = users.findIndex(u => u.id === id)
      if (index !== -1) {
        users[index] = {
          ...users[index],
          ...updatedData,
          id: users[index].id,
          createTime: users[index].createTime,
        }
        resolve(users[index])
      } else {
        resolve(null)
      }
    }, 500)
  })
}

// 删除用户
export const deleteUser = id => {
  return new Promise(resolve => {
    setTimeout(() => {
      const index = users.findIndex(u => u.id === id)
      if (index !== -1) {
        users.splice(index, 1)
        resolve(true)
      } else {
        resolve(false)
      }
    }, 500)
  })
}
