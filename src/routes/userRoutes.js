const router = require('express').Router()
const c = require('../controllers/userController')
const v = require('../validations/userValidation')

router.post('/signup', v.signupValidation, c.signup)
router.delete('/:userId', c.deleteUser)

module.exports = router
