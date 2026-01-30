const { validationResult } = require('express-validator')
const bcrypt = require('bcryptjs')
const service = require('../services/userService')

exports.signup = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json(errors.array())

  const { name, email, password } = req.body

  const existing = await service.findByEmail(email)
  if (existing.data) return res.status(409).json({ message: 'Email already exists' })

  const hashed = await bcrypt.hash(password, 10)

  const { data, error } = await service.createUser({
    name,
    email,
    password: hashed
  })

  if (error) return res.status(500).json({ message: error.message })

  res.status(201).json(data)
}

exports.deleteUser = async (req, res) => {
  await service.deleteUser(req.params.userId)
  res.json({ message: 'User and related todos deleted' })
}
