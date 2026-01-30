const supabase = require('../config/supabase')

exports.createTodo = async (data) =>
  supabase.from('todos').insert(data).select().single()

exports.getTodosByUser = async (userId) =>
  supabase.from('todos').select('*').eq('user_id', userId)

exports.updateTodo = async (id, data) =>
  supabase.from('todos').update(data).eq('id', id).select().single()

exports.deleteTodo = async (id) =>
  supabase.from('todos').delete().eq('id', id)

exports.findTodo = async (id) =>
  supabase.from('todos').select('*').eq('id', id).single()
