# 🚲 BikeSafe Ciclovia — Aluno #19

Aplicativo para ciclistas urbanos registrarem obstruções em ciclovias, condições da pista, bicicletários e pontos que precisam de manutenção. A proposta é colaborar com o mapeamento da mobilidade urbana.

## Funcionalidades
- Cadastro e login com Supabase Auth.
- Rotas protegidas para usuários autenticados.
- Captura de fotografia pela câmera do dispositivo (Capacitor Camera).
- Captura de latitude e longitude (Capacitor Geolocation).
- Envio da fotografia ao bucket `ciclovias-fotos`.
- Registro das informações na tabela `pontos_ciclista`.
- Listagem dos registros salvos.
- Notificação local após contribuição adicionada.

## Tecnologias
React, Vite, TailwindCSS, Supabase Auth, Supabase Database, Supabase Storage, Capacitor Camera, Capacitor Geolocation, Capacitor Local Notifications e GitHub Actions.

## 1. Instalação
```bash
npm install
```

## 2. Configuração do Supabase
1. Crie um projeto no Supabase.
2. Abra o SQL Editor.
3. Execute todo o conteúdo de `supabase/schema.sql`.
4. Copie a URL do projeto e a chave `anon`/publishable nas configurações da API.
5. Crie um arquivo `.env` na raiz copiando o `.env.example`.
6. Preencha os valores:

```env
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA_CHAVE_ANON_PUBLIC
```

Não publique o arquivo `.env` no GitHub. A chave usada no frontend deve ser a chave pública (anon/publishable), nunca a `service_role`.

## 3. Executar no computador
```bash
npm run dev
```
Abra o endereço local exibido pelo Vite. Para testar login e registros, configure primeiro o Supabase.

## 4. Gerar o projeto Android
É necessário ter Android Studio e o ambiente Android configurados. Execute:

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

Se a pasta `android` já existir, não execute novamente `npx cap add android`; use apenas `npx cap sync android`.

## 5. GitHub Actions — gerar APK
1. Envie o projeto para um repositório GitHub.
2. No repositório, entre em **Settings > Secrets and variables > Actions**.
3. Crie os secrets `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
4. Faça um push na branch `main` ou execute manualmente o workflow **BikeSafe - Gerar APK Android** na aba Actions.
5. Ao terminar, abra a execução e baixe o artefato `BikeSafe-Ciclovia-APK`.

## Estrutura do banco
A tabela `pontos_ciclista` guarda `user_id`, `tipo_ponto`, `estado_pista`, `foto_url`, `latitude`, `longitude` e `criado_em`. A segurança é aplicada com Row Level Security (RLS). O bucket `ciclovias-fotos` é público para exibição das imagens; o envio e a alteração dos arquivos são limitados à pasta do usuário autenticado.

## Observações para teste no celular
- A câmera, GPS e notificações precisam ser testados em dispositivo Android real ou em ambiente compatível.
- Permita o acesso à câmera e à localização quando o Android solicitar.
- A localização precisa estar ativada no aparelho.
- A notificação é local e aparece no dispositivo que realizou o cadastro.
- Se a confirmação de e-mail estiver habilitada no Supabase, confirme o e-mail antes do primeiro login.

## Entregáveis da atividade
- Código-fonte React e TailwindCSS.
- Script SQL em `supabase/schema.sql`.
- Workflow em `.github/workflows/android.yml`.
- APK gerado pelo GitHub Actions.
- Evidências: login, formulário com foto e coordenadas, linha na tabela e arquivo no bucket.
