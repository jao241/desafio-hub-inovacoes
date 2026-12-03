# Protótipo da página inicial do IFBA

Este projeto apresenta uma proposta independente para a página inicial do Instituto Federal da Bahia (IFBA). O protótipo foi desenvolvido com HTML, CSS e JavaScript a partir de um relatório acadêmico de avaliação de usabilidade e acessibilidade. Seu objetivo é tornar mais fácil encontrar cursos, campi, processos seletivos e serviços institucionais.

A página usa conteúdos e links do portal oficial como referência. As notícias e os avisos reproduzidos no protótipo representam uma captura da página e podem estar desatualizados. Consulte o [portal oficial do IFBA](https://portal.ifba.edu.br/) para informações atuais.

## Melhorias da versão atual

- **Navegação e tarefas principais:** acesso rápido a processos seletivos, cursos, campi, SUAP e outros sistemas no início da página. O menu móvel utiliza um botão e informa seu estado de abertura.
- **Cursos e campi:** link textual para licenciaturas e acessos à escolha de campus no portal oficial.
- **Serviços e destinos:** correção de um link do SUAP que apontava para a biblioteca, identificação dos acessos de e-mail Google e Zimbra e link textual para o cadastro do IFBA no e-MEC.
- **Avisos:** carrossel controlado manualmente, com botões de seta e seletores identificados pelo assunto.
- **Acessibilidade:** link para pular ao conteúdo, nomes textuais para os atalhos, hierarquia de títulos e botão de alto contraste que informa seu estado.
- **Organização e responsividade:** cabeçalho e rodapé simplificados, notícias em destaque, diretório de links por assunto e layout adaptado a diferentes larguras de tela.

O [relatório de melhorias](Relatorio_de_melhorias_IFBA.docx) relaciona as alterações aos problemas identificados na avaliação. A lista de campi com busca por cidade, a confirmação dos serviços de e-mail e a verificação do VLibras permanecem pendentes. A consolidação editorial das notícias é parcial, e ainda são necessários testes com leitores de tela, participantes e dispositivos reais.

## Executar o servidor

Instale o Node.js. Na pasta do projeto, execute:

```bash
npm start
```

Abra [http://localhost:8000/](http://localhost:8000/) no navegador. O servidor usa módulos nativos do Node.js e não precisa de instalação de dependências. Para encerrá-lo, pressione `Ctrl+C` no terminal.

Se a porta 8000 estiver ocupada, escolha outra porta.

```bash
# Linux ou macOS
PORT=8080 npm start
```

```powershell
# Windows PowerShell
$env:PORT=8080; npm start
```

Nesse exemplo, acesse `http://localhost:8080/`.

Para permitir acesso a outros dispositivos da mesma rede, inicie o servidor com o endereço `0.0.0.0`.

```bash
# Linux ou macOS
HOST=0.0.0.0 npm start
```

```powershell
# Windows PowerShell
$env:HOST='0.0.0.0'; npm start
```

Nos outros dispositivos, acesse `http://IP-DO-COMPUTADOR:8000/`, substituindo `IP-DO-COMPUTADOR` pelo endereço do computador que executa o servidor. A rede e o firewall precisam permitir a conexão.

## Arquivos principais

- `index.html` contém a estrutura e o conteúdo da página.
- `style.css` define o visual e os ajustes para diferentes telas.
- `script.js` controla o menu, o contraste e os avisos.
- `server.js` disponibiliza os arquivos da página por HTTP.
- `assets/` e `imagens/` armazenam os recursos visuais do projeto.
