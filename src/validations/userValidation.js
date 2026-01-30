const { body } = require('express-validator')

exports.signupValidation = [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 8 })
]
