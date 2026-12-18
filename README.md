# CadastroWeb — Exercício Integrador 03

Aplicação React para cadastro de pessoas físicas e jurídicas. Os dois enunciados fornecidos descrevem o mesmo CRUD, reunido neste projeto.

## Executar

Requisitos: Node.js compatível com a versão instalada do Vite e npm.

```bash
npm install
npm run dev
```

Abra o endereço informado pelo Vite. A aplicação inicia em `/cadastrar`. Use o menu para acessar a listagem. Os dados ficam no localStorage do navegador, nas chaves `pessoasFisicas` e `pessoasJuridicas`. O preenchimento automático de CEP requer acesso à internet. Se o ViaCEP estiver indisponível, o endereço pode ser preenchido manualmente.

## Funcionalidades

- Cadastro, consulta, edição e exclusão com confirmação para PF e PJ.
- Endereço com consulta ao ViaCEP, cálculo de região e preenchimento manual.
- Inclusão e remoção de telefones, título eleitoral e inscrição estadual.
- Novos atributos específicos: data de nascimento para PF e nome fantasia para PJ.
- Listagem paginada com filtro por nome e coluna do atributo específico.
- Formulário compartilhado para cadastro e edição, com datas convertidas por dayjs.
- Navegação responsiva com menu e Drawer.

## Verificação

```bash
npm run lint
npm run build
```

Com o servidor de desenvolvimento em execução e Google Chrome instalado, execute:

```bash
npm run test:browser
```

O teste cria dois registros PF e dois PJ em um contexto isolado do navegador. Verifica persistência, telefones, filtro, detalhes, edição e cancelamento e confirmação da exclusão. Consulta o ViaCEP e utiliza preenchimento manual se o serviço estiver indisponível. Para usar outro canal Playwright, defina `PLAYWRIGHT_CHANNEL`. Para outro endereço, defina `APP_URL`.

## Respostas às questões teóricas

### 1. Responsabilidade das camadas

A apresentação contém os componentes e formulários React que recebem eventos e exibem dados. A navegação define as rotas e o layout compartilhado. O domínio representa pessoas e seus relacionamentos por classes com atributos privados, herança e métodos de validação. A persistência utiliza os DAOs para converter os objetos e executar operações no localStorage.

### 2. Por que usar toPlain()?

Os atributos privados não são enumerados por JSON.stringify. O método reúne os valores necessários em objetos simples e evita serializar referências circulares entre objetos relacionados. JSON.parse recupera objetos simples, sem os métodos e atributos privados das instâncias originais. Para recuperar o comportamento das classes, seria necessário reconstruir as instâncias com seus métodos.

### 3. Como distinguir cadastro e edição?

PessoaFormOO lê tipo e id com useParams. Quando há id, busca o registro no DAO e preenche o formulário com setFieldsValue, convertendo datas com dayjs. Ao salvar, chama atualizar(id, pessoa). Sem id, chama salvar(pessoa).

### 4. Diferença entre filter() e find()

Filter retorna um novo array com todos os elementos que satisfazem a condição, inclusive um array vazio. Find retorna o primeiro elemento correspondente ou undefined. A listagem precisa de vários resultados e a visualização procura um único id.

### 5. Caminho de um novo atributo

O campo do formulário recebe o valor. No envio, PessoaFormOO converte a data para uma string quando necessário e chama o setter da classe PF ou PJ. O DAO lê o valor pelo getter em toPlain e o grava como JSON. Na consulta, o DAO recupera os dados com JSON.parse. VisualizaPessoa encontra o registro pelo id e exibe o atributo em Descriptions. Na edição, o valor volta ao formulário e pode ser alterado.

### 6. Papel de Outlet

Outlet indica onde o elemento da rota filha será renderizado dentro de MainLayout. Assim, cabeçalho, menu e rodapé permanecem compartilhados durante a navegação entre telas.

## Referências de estudo

- [BFD_JS_OO](https://github.com/vaguettibfd/BFD_JS_OO) — classes e relacionamentos do domínio.
- [ebook_reactjs](https://github.com/vaguettibfd/ebook_reactjs) — componentes de cadastro e integração React.
- [ReactJS Básico](https://reactbook.incluc0de.com.br/docs/intro) — componentes, formulários e CRUD com armazenamento local.
- [JavaScript e Orientação a Objetos](https://js-oo-ebook.vercel.app) — encapsulamento, herança, relacionamentos e DAO.

