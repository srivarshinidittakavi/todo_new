const router = require('express').Router()
const c = require('../controllers/todoController')
const v = require('../validations/todoValidation')

router.post('/add-todo', v.createTodoValidation, c.addTodo)
router.get('/get-my-todo/:userId', v.userIdValidation, c.getMyTodos)
router.put('/update-todo/:todoId', v.todoIdValidation, c.updateTodo)
router.delete('/delete-todo/:todoId', v.todoIdValidation, c.deleteTodo)

module.exports = router
