import { supabase } from '../lib/supabase'

const BUCKET = 'ciclovias-fotos'

export async function listRecords() {
  const { data, error } = await supabase
    .from('pontos_ciclista')
    .select('*')
    .order('criado_em', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createRecord({ userId, tipoPonto, estadoPista, photoDataUrl, latitude, longitude }) {
  const response = await fetch(photoDataUrl)
  const blob = await response.blob()
  const extension = blob.type === 'image/png' ? 'png' : 'jpg'
  const filePath = `${userId}/${crypto.randomUUID()}.${extension}`

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, blob, { contentType: blob.type || 'image/jpeg', upsert: false })
  if (uploadError) throw uploadError

  const { data: publicData } = supabase.storage.from(BUCKET).getPublicUrl(filePath)
  const { data, error } = await supabase
    .from('pontos_ciclista')
    .insert({
      user_id: userId,
      tipo_ponto: tipoPonto,
      estado_pista: estadoPista,
      foto_url: publicData.publicUrl,
      latitude,
      longitude
    })
    .select()
    .single()

  if (error) {
    // Se o registro falhar, tenta remover o arquivo que acabou de ser enviado.
    await supabase.storage.from(BUCKET).remove([filePath])
    throw error
  }
  return data
}
