import { createClient } from '@supabase/supabase-js'

export async function POST(req) {
  const { userId } = await req.json()

  if (!userId) {
    return Response.json({ error: 'User ID required' }, { status: 400 })
  }

  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )

  // 🔥 Delete user from auth
  const { error: authError } =
    await supabaseAdmin.auth.admin.deleteUser(userId)

  if (authError) {
    return Response.json({ error: authError.message }, { status: 500 })
  }

  // 🔥 Delete related data (optional but recommended)
  await supabaseAdmin.from('profiles').delete().eq('id', userId)
  await supabaseAdmin.from('trips').delete().eq('user_id', userId)
  await supabaseAdmin.from('expenses').delete().eq('user_id', userId)

  return Response.json({ success: true })
}