import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

serve(async (req) => {
  try {
    const { userId, title, message, postId } = await req.json()
    
    console.log('=== SENDING NOTIFICATION ===')
    console.log('userId:', userId)
    console.log('title:', title)
    
    // Supabase 클라이언트 생성
    const supabase = createClient(supabaseUrl, supabaseKey)
    
    // 사용자의 FCM 토큰 가져오기
    const { data: user } = await supabase
      .from('users')
      .select('fcm_token')
      .eq('id', userId)
      .single()
    
    if (!user?.fcm_token) {
      console.log('No FCM token found')
      return new Response(
        JSON.stringify({ error: 'No FCM token' }), 
        { status: 400 }
      )
    }
    
    console.log('FCM token found:', user.fcm_token.substring(0, 20) + '...')
    
    // TODO: Firebase Admin SDK로 FCM 발송
    // 지금은 로그만 출력
    
    return new Response(
      JSON.stringify({ 
        success: true,
        message: 'Notification logged (FCM not implemented yet)' 
      }),
      { headers: { "Content-Type": "application/json" } }
    )
    
  } catch (error) {
    console.error('Error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    )
  }
})