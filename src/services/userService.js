const supabase = require('../config/supabase')

exports.findByEmail = async (email) =>
  supabase.from('users').select('*').eq('email', email).single()

exports.createUser = async (data) =>
  supabase.from('users').insert(data).select().single()

exports.deleteUser = async (id) =>
  supabase.from('users').delete().eq('id', id)
