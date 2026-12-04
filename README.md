# 🚴 BikeSafe Ciclovia

**Mapeamento de ciclovias e bicicletários para uma mobilidade urbana mais segura!**

## 📌 Sobre o projeto

O **BikeSafe Ciclovia** é um aplicativo desenvolvido com o objetivo de ajudar ciclistas a identificar e registrar pontos relacionados à infraestrutura cicloviária, contribuindo para uma mobilidade urbana mais segura e acessível.

Por meio do aplicativo, os usuários podem registrar pontos, informar as condições das pistas e compartilhar informações que auxiliam outros ciclistas durante seus trajetos.

## 🎯 Objetivo

Facilitar o mapeamento de ciclovias e bicicletários, permitindo que os ciclistas compartilhem informações sobre a infraestrutura disponível e as condições encontradas nos trajetos.

## ⚙️ Funcionalidades

- 📍 Captura da localização do usuário por GPS.
- 📸 Registro de fotos utilizando a câmera do celular.
- 🚴 Cadastro de pontos relacionados às ciclovias e bicicletários.
- 🛣️ Registro das condições e do estado das pistas.
- ☁️ Armazenamento das informações no Supabase.
- 🔐 Sistema de autenticação de usuários.
- 🔔 Suporte a notificações locais.
- 📱 Aplicativo preparado para dispositivos Android.

## 💻 Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| React | Desenvolvimento da interface |
| Vite | Ferramenta de construção do projeto |
| Tailwind CSS | Estilização |
| JavaScript | Funcionalidades e lógica |
| Supabase | Banco de dados, autenticação e armazenamento |
| PostgreSQL | Banco de dados relacional |
| Capacitor | Integração com recursos nativos do celular |
| Android | Plataforma do aplicativo |
| GitHub Actions | Automação da geração do APK |

## 🗄️ Banco de dados – Supabase

O projeto utiliza o Supabase para armazenar os dados dos usuários e os pontos registrados no aplicativo.

### Tabela: `pontos_ciclista`

A tabela armazena as seguintes informações:

- `id`: Identificador único do registro.
- `user_id`: Identificação do usuário responsável pelo cadastro.
- `tipo_ponto`: Tipo de ponto registrado.
- `estado_pista`: Condição da pista.
- `foto_url`: Endereço da imagem armazenada.
- `latitude`: Coordenada de latitude.
- `longitude`: Coordenada de longitude.
- `criado_em`: Data e horário do registro.

### 📷 Imagens da configuração do Supabase

**Configuração da tabela:**
<img width="1915" height="594" alt="Captura de tela 2026-12-04 105100" src="https://github.com/user-attachments/assets/648a21b9-0618-400d-9221-cde26073459b" />


## 📱 Imagens do aplicativo

Abaixo serão apresentadas algumas telas e funcionalidades desenvolvidas no BikeSafe Ciclovia.

### Tela inicial
<img width="738" height="1599" alt="WhatsApp Image 2026-12-04 at 10 50 09 (1)" src="https://github.com/user-attachments/assets/1fb90308-2d26-4cd2-bab3-9603f7c2a132" />


### Tela de login e cadastro
<img width="738" height="1599" alt="WhatsApp Image 2026-12-04 at 10 50 09 (2)" src="https://github.com/user-attachments/assets/d30b85ee-33d1-4b6a-aa73-7fbb9a7431f6" />



### Cadastro de pontos
<img width="738" height="1599" alt="WhatsApp Image 2026-12-04 at 10 50 09 (1)" src="https://github.com/user-attachments/assets/1e536a10-0fe3-41b8-8ae4-70b32c2eea3f" />


## 📲 Geração do APK Android

A geração do aplicativo Android é realizada por meio do **GitHub Actions**, utilizando Gradle e Capacitor.

O processo de construção inclui:

1. Instalação das dependências do projeto.
2. Configuração das variáveis de ambiente do Supabase.
3. Construção da aplicação com Vite.
4. Sincronização dos arquivos com o Capacitor.
5. Compilação do aplicativo Android.
6. Disponibilização do APK como artefato no GitHub Actions.


## 👩‍💻 Desenvolvedora

Projeto desenvolvido por **Kemmily de Sousa Carvalho**, como parte das atividades de Desenvolvimento de Sistemas.

---

**BikeSafe Ciclovia – Mais segurança, informação e tecnologia para quem pedala!** 🚴💚
