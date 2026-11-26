# JEW D'OR — Portal oficial

Rebuild completo do portal original em HTML/CSS/JavaScript, mantendo os dados iniciais, escudos e fotos. O site abre em modo local e pode ser conectado ao Supabase para banco persistente, autenticação de administrador, sincronização entre visitantes e upload de imagens.

## Recursos implementados

- Página inicial com estatísticas e contagem regressiva da próxima cerimônia (data pode ficar "a definir").
- Navegação responsiva para celular e desktop.
- Participantes: pesquisa, filtro por clube, perfil, biografia, clube e conquistas reveladas.
- Clubes: escudo, fundador, ano, história, filosofia e elenco.
- Categorias: cards e resultado público apenas quando revelado.
- Museu e Hall da Fama de campeões publicados.
- Cerimônia: apresentação por categoria, revelar vencedor, foto e efeitos, modo tela cheia.
- Administração: gerenciar categorias, participantes, clubes, edições, data da cerimônia, texto institucional.
- Definir vencedores e controlar revelação individual ou coletiva.
- Upload de fotos/escudos (local em modo local; Supabase Storage quando conectado).
- Exportar/importar backup JSON completo.
- Migração automática dos vencedores salvos no localStorage da versão anterior, quando presente.
- Supabase: autenticação de administrador, RLS, sincronização compartilhada, resultados não revelados ocultos pela RPC pública.


## Começar sem banco
1. Extraia o ZIP.
2. Abra `index.html` no navegador (Chrome/Edge atual).
3. Navegue até Admin. Em modo local, os dados são salvos no navegador atual.

**Modo local é para teste:** não sincroniza com outros dispositivos e não tem login. Não o use como painel compartilhado público.


## Conectar banco gratuito
Siga o arquivo `SUPABASE_SETUP.md` e execute `supabase/setup.sql` no SQL Editor do Supabase. Depois, configure `js/config.js` com o Project URL e a chave anon/publishable pública. A conta de administrador deve ser adicionada à tabela `admin_users`.

No primeiro acesso autenticado por um administrador, o site inicializa a linha principal do banco com os dados iniciais/local, se ainda não houver estado salvo. Depois, alterações salvas sincronizam pelo banco. O público recebe apenas resultados revelados por meio da função `jewdor_public_state`.


## Publicar gratuitamente no GitHub Pages
- O workflow `.github/workflows/pages.yml` está incluído.
- Crie repositório e copie **todo o conteúdo desta pasta** para a raiz do repositório, incluindo a pasta `.github`.
- Em Settings → Pages, configure a fonte como GitHub Actions.
- Faça push para `main` ou execute o workflow manualmente.
- Antes de publicar, configure o Supabase e teste o login Admin.


## Backup e segurança
- Faça backups JSON antes de mudanças importantes.
- Não coloque senha, service role key ou qualquer chave secreta no site.
- A chave `anon`/`publishable` é a chave pública do cliente; as permissões reais ficam nas políticas RLS do banco.
- Os resultados não revelados não devem ser retornados pela função pública. A tabela `site_state` tem RLS e só admins autorizados podem ler/gravar seu estado bruto.
- A configuração local não substitui o banco: depois de conectado, use a sincronização compartilhada e valide os dados.
