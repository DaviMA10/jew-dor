# Conectar o JEW D'OR ao Supabase (gratuito)

O site funciona imediatamente em **modo local**, sem cadastro ou banco. Nesse modo, os dados são salvos no navegador do dispositivo e não sincronizam entre pessoas.

Para banco real, login e sincronização pública, siga estas etapas:

## 1. Criar projeto
1. Crie uma conta em https://supabase.com/ e um projeto novo.
2. Escolha a região mais próxima, se oferecida.
3. Espere o banco terminar de provisionar.

## 2. Criar banco e políticas
1. Abra **SQL Editor** no projeto Supabase.
2. Abra `supabase/setup.sql` deste pacote.
3. Copie o conteúdo inteiro, cole no SQL Editor e clique **Run**.

Isso cria as tabelas `admin_users` e `site_state`, políticas RLS, a função pública que só entrega resultados revelados e o bucket de fotos.

## 3. Criar sua conta de login
1. No Supabase, vá para **Authentication → Users**.
2. Crie seu usuário (ou use o cadastro habilitado e confirme o e-mail, conforme a configuração de Auth).
3. Copie o UUID do usuário.
4. No SQL Editor, rode o comando abaixo, substituindo o UUID:

```sql
insert into public.admin_users(user_id)
values ('COLE-SEU-UUID-AQUI');
```

Apenas usuários listados em `admin_users` têm permissão de administrar e acessar os resultados ainda não revelados. Não compartilhe sua conta de administrador.

## 4. Configurar o site
1. Abra `js/config.js`.
2. No Supabase, acesse **Project Settings → API**.
3. Copie o **Project URL** para `supabaseUrl`.
4. Copie a chave **anon / publishable** (nunca a service_role) para `supabaseAnonKey`.
5. Salve o arquivo.

Exemplo (valores ilustrativos; substitua pelos do seu projeto):

```js
window.JD_CONFIG = {
  supabaseUrl: 'https://SEU-PROJETO.supabase.co',
  supabaseAnonKey: 'SUA-CHAVE-PUBLICA-ANON',
};
```

## 5. Primeira conexão e migração dos dados
- Abra o site e entre em **Admin**.
- Faça login com o usuário autorizado.
- Na primeira conexão de administrador, o estado local atual (13 participantes, 2 clubes, 19 categorias e data de 2026) é usado para iniciar o registro principal no banco, caso ainda esteja vazio.
- Se você já alterou dados no modo local, faça um backup antes de conectar para guardar uma cópia.
- A partir daí, alterações salvas pelo administrador sincronizam no banco; visitantes carregam o estado público e os resultados ocultos não são retornados pelo RPC.

## 6. Publicar sem pagar (GitHub Pages)
1. Crie um repositório GitHub.
2. Copie **o conteúdo da pasta `site/`** para a raiz do repositório (index.html deve ficar na raiz).
3. Commit/push.
4. Em **Settings → Pages**, escolha a fonte **GitHub Actions**.
5. O workflow em `.github/workflows/pages.yml` (copie para o repositório se estiver fora da pasta `site`) publica automaticamente.
6. O GitHub mostrará o endereço público da página.


## Modo local, backups e cuidados
- O modo local não tem login; é adequado para experimentar, mas não para um site público com painel aberto.
- Use Admin → Categorias → Backup completo, antes de grandes alterações. O arquivo JSON pode restaurar o estado.
- Para sincronizar entre dispositivos, o Supabase precisa estar conectado e o administrador autenticado.
- O site e o Supabase possuem limites de plano gratuito; consulte a página de preços do Supabase para condições atuais.
- Fotos locais são armazenadas em `assets/`. Fotos enviadas no painel, quando conectado e autenticado, são carregadas no bucket `jewdor-media`.
- Nunca coloque `service_role` key no `config.js`, em arquivos públicos ou em mensagens.
