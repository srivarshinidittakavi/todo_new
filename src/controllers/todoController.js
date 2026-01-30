const { validationResult } = require('express-validator')
const todoService = require('../services/todoService')
const userService = require('../services/userService')

exports.addTodo = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json(errors.array())

  const { title, description, userId } = req.body

  const user = await userService.deleteUser(userId)
  if (!user) return res.status(404).json({ message: 'User not found' })

  const { data, error } = await todoService.createTodo({
    title,
    description,
    user_id: userId
  })

  if (error) return res.status(500).json({ message: error.message })

  res.status(201).json(data)
}

exports.getMyTodos = async (req, res) => {
  const { data } = await todoService.getTodosByUser(req.params.userId)
  res.json(data)
}

exports.updateTodo = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json(errors.array())

  const { data, error } = await todoService.updateTodo(
    req.params.todoId,
    req.body
  )

  if (error) return res.status(404).json({ message: 'Todo not found' })

  res.json(data)
}

exports.deleteTodo = async (req, res) => {
  await todoService.deleteTodo(req.params.todoId)
  res.json({ message: 'Todo deleted' })
}
