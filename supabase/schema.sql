-- BikeSafe Ciclovia | Aluno #19
-- Execute este script no SQL Editor do seu projeto Supabase.

CREATE TABLE IF NOT EXISTS public.pontos_ciclista (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tipo_ponto TEXT NOT NULL,
  estado_pista TEXT NOT NULL,
  foto_url TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  criado_em TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.pontos_ciclista ENABLE ROW LEVEL SECURITY;

-- Remova políticas anteriores com os mesmos nomes antes de recriar.
DROP POLICY IF EXISTS "Usuarios autenticados visualizam pontos_ciclista" ON public.pontos_ciclista;
DROP POLICY IF EXISTS "Usuario insere proprio registro em pontos_ciclista" ON public.pontos_ciclista;

CREATE POLICY "Usuarios autenticados visualizam pontos_ciclista"
  ON public.pontos_ciclista
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Usuario insere proprio registro em pontos_ciclista"
  ON public.pontos_ciclista
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Bucket público para que as fotos possam ser exibidas pela URL pública.
INSERT INTO storage.buckets (id, name, public)
VALUES ('ciclovias-fotos', 'ciclovias-fotos', true)
ON CONFLICT (id) DO UPDATE SET public = EXCLUDED.public;

-- O usuário só pode enviar arquivos dentro da própria pasta (user_id).
DROP POLICY IF EXISTS "Usuarios enviam suas fotos de ciclovia" ON storage.objects;
CREATE POLICY "Usuarios enviam suas fotos de ciclovia"
  ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'ciclovias-fotos'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "Usuarios atualizam suas fotos de ciclovia" ON storage.objects;
CREATE POLICY "Usuarios atualizam suas fotos de ciclovia"
  ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'ciclovias-fotos'
    AND (storage.foldername(name))[1] = auth.uid()::text
  )
  WITH CHECK (
    bucket_id = 'ciclovias-fotos'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "Usuarios removem suas fotos de ciclovia" ON storage.objects;
CREATE POLICY "Usuarios removem suas fotos de ciclovia"
  ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'ciclovias-fotos'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Como o bucket é público, a leitura das imagens não exige autenticação.
DROP POLICY IF EXISTS "Publico visualiza fotos de ciclovia" ON storage.objects;
CREATE POLICY "Publico visualiza fotos de ciclovia"
  ON storage.objects
  FOR SELECT TO public
  USING (bucket_id = 'ciclovias-fotos');
