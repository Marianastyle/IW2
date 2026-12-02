export type Question = { id: number; topic: string; question: string; options: string[]; answer: number; explanation: string };

export const questions: Question[] = [
  {
    "id": 1,
    "topic": "TypeScript",
    "question": "O que o utility type Partial<T> faz no TypeScript?",
    "options": [
      "Torna todas as propriedades de um tipo T obrigatórias.",
      "Torna todas as propriedades de um tipo T opcionais.",
      "Cria um novo tipo apenas com as propriedades de leitura (readonly).",
      "Remove as propriedades nulas ou undefined de T.",
      "Transforma todas as propriedades de T em métodos."
    ],
    "answer": 1,
    "explanation": "Partial<T> cria um tipo com todas as propriedades de T marcadas como opcionais."
  },
  {
    "id": 2,
    "topic": "TypeScript",
    "question": "Qual é o principal benefício de usar Generics em uma função TypeScript?",
    "options": [
      "Permitir que a função aceite apenas o tipo any.",
      "Compilar o código JavaScript mais rapidamente.",
      "Reutilizar o código mantendo a segurança de tipos (type safety) com base nos tipos passados ou inferidos.",
      "Garantir que a função seja estritamente síncrona.",
      "Impedir que a função receba parâmetros."
    ],
    "answer": 2,
    "explanation": "Generics permitem reutilizar funções e estruturas mantendo a verificação de tipos conforme os tipos informados ou inferidos."
  },
  {
    "id": 3,
    "topic": "NestJS",
    "question": "No NestJS, qual decorator é utilizado para registrar uma classe como um provedor (provider) que pode ser injetado em outros lugares?",
    "options": [
      "@Controller()",
      "@Injectable()",
      "@Module()",
      "@Provider()",
      "@Get()"
    ],
    "answer": 1,
    "explanation": "@Injectable() marca uma classe para que ela possa participar do sistema de injeção de dependências do NestJS."
  },
  {
    "id": 4,
    "topic": "NestJS",
    "question": "Qual é o principal propósito de um Pipe no NestJS?",
    "options": [
      "Interceptar requisições HTTP antes de chegarem à rota para verificar autenticação e permissões.",
      "Gerenciar o ciclo de vida da conexão com o banco de dados.",
      "Emitir eventos em tempo real via WebSockets.",
      "Transformar dados de entrada ou realizar validação de payloads (por exemplo, usando class-validator).",
      "Renderizar páginas HTML no navegador."
    ],
    "answer": 3,
    "explanation": "Pipes são usados principalmente para transformar e validar os dados recebidos antes que cheguem ao método do controller."
  },
  {
    "id": 5,
    "topic": "React",
    "question": "O que acontece se você passar um array de dependências vazio [] para o Hook useEffect no React?",
    "options": [
      "O efeito será executado a cada renderização do componente.",
      "O efeito nunca será executado, nem mesmo na montagem.",
      "O efeito será executado apenas uma vez, logo após a montagem inicial do componente.",
      "O React lançará um erro de sintaxe ou de execução no console.",
      "O efeito será executado somente quando o componente for desmontado."
    ],
    "answer": 2,
    "explanation": "Com um array de dependências vazio, o efeito é executado após a montagem inicial do componente (considerando o comportamento usual fora das verificações extras do Strict Mode em desenvolvimento)."
  },
  {
    "id": 6,
    "topic": "React",
    "question": "Ao atualizar um estado no React baseado no valor anterior (por exemplo, incrementar um contador), qual é a forma recomendada para evitar problemas de concorrência ou batching?",
    "options": [
      "Usar a forma funcional de atualização, como setCount(prevCount => prevCount + 1).",
      "Forçar uma renderização síncrona chamando forceUpdate() logo em seguida.",
      "Utilizar variáveis globais do window fora do componente para guardar o valor.",
      "Transformar obrigatoriamente o componente funcional em um componente de Classe.",
      "Alterar diretamente o valor da variável de estado."
    ],
    "answer": 0,
    "explanation": "A forma funcional recebe o estado anterior mais recente e calcula o próximo valor a partir dele."
  },
  {
    "id": 7,
    "topic": "TypeScript",
    "question": "O que o operador keyof faz no TypeScript?",
    "options": [
      "Retorna um tipo união contendo as chaves de um determinado tipo/objeto.",
      "Retorna o valor da primeira propriedade de um objeto em tempo de execução.",
      "Converte um objeto TypeScript em uma string JSON.",
      "Cria um tipo imutável (readonly) a partir de uma interface.",
      "Retorna os valores de todas as propriedades de um objeto."
    ],
    "answer": 0,
    "explanation": "keyof produz uma união com as chaves conhecidas de um tipo, como 'nome' | 'idade'."
  },
  {
    "id": 8,
    "topic": "NestJS",
    "question": "Para que serve a propriedade imports no decorator @Module() do NestJS?",
    "options": [
      "Para importar arquivos de estilo CSS, imagens ou assets estáticos para a aplicação.",
      "Para importar outros módulos que exportam provedores necessários para os componentes deste módulo.",
      "Para declarar a lista de controllers que pertencem exclusivamente a este módulo.",
      "Para carregar variáveis de ambiente do arquivo .env.",
      "Para registrar diretamente todas as rotas HTTP da aplicação."
    ],
    "answer": 1,
    "explanation": "A propriedade imports declara outros módulos dos quais o módulo atual precisa utilizar provedores exportados."
  },
  {
    "id": 9,
    "topic": "React",
    "question": "No React, as props recebidas por um componente filho são:",
    "options": [
      "Mutáveis diretamente pelo componente filho para atualizar a interface.",
      "Convertidas automaticamente em estado local na primeira renderização.",
      "Compartilhadas por referência mutável com o componente pai.",
      "Somente leitura (read-only), devendo ser tratadas como imutáveis pelo componente filho.",
      "Atualizadas automaticamente pelo filho sempre que ele precisar."
    ],
    "answer": 3,
    "explanation": "Props são somente leitura. Para solicitar uma mudança, o filho pode chamar uma função recebida do componente pai."
  },
  {
    "id": 10,
    "topic": "Integração",
    "question": "Qual é uma prática eficiente para garantir a segurança de tipos (type safety) entre uma API NestJS e um front-end React em um monorepo?",
    "options": [
      "Reescrever todas as interfaces e tipos manualmente em arquivos .d.ts no projeto React.",
      "Desativar o TypeScript no front-end para evitar conflitos de versão de tipos.",
      "Compartilhar as interfaces de DTOs e entidades (ou usar bibliotecas como tRPC / openapi-typescript) entre o backend e o frontend.",
      "Converter todas as respostas JSON para XML antes de enviar ao React.",
      "Duplicar os tipos em cada tela do front-end, sem compartilhamento."
    ],
    "answer": 2,
    "explanation": "Compartilhar tipos ou gerá-los a partir do contrato da API reduz divergências e mantém a tipagem consistente entre backend e frontend."
  },
  {
    "id": 11,
    "topic": "TypeScript",
    "question": "Qual é a principal utilidade de um Type Guard personalizado utilizando o predicado param is Type no TypeScript?",
    "options": [
      "O operador is força uma conversão de tipo em tempo de execução semelhante a as unknown as Type.",
      "Permite que a função retorne um booleano e informe ao compilador para refinar (narrow) o tipo da variável após a chamada.",
      "Garante que a função seja assíncrona e valide schemas via Zod ou Class-Validator.",
      "Substitui a necessidade de utilizar typeof e instanceof em todos os contextos.",
      "Converte automaticamente qualquer valor desconhecido em uma string."
    ],
    "answer": 1,
    "explanation": "Um predicado de tipo comunica ao compilador que, quando a função retorna true, o valor pode ser tratado como o tipo indicado."
  },
  {
    "id": 12,
    "topic": "TypeScript",
    "question": "Como o Utility Type Omit<T, K> é construído internamente na biblioteca padrão do TypeScript em relação a outros Utility Types?",
    "options": [
      "É definido combinando Pick e Exclude, tipicamente como Pick<T, Exclude<keyof T, K>>.",
      "Utiliza a palavra-chave delete combinada com Mapped Types sobre o protótipo da classe.",
      "É um operador nativo compilado diretamente pelo motor V8 sem o uso de Mapped Types.",
      "Transforma todas as propriedades de T em opcionais antes de filtrar as chaves K.",
      "Combina Partial e Required para remover propriedades."
    ],
    "answer": 0,
    "explanation": "Omit seleciona as propriedades de T cujas chaves não pertencem a K, usando a combinação de Pick, Exclude e keyof."
  },
  {
    "id": 13,
    "topic": "TypeScript",
    "question": "Qual é a função da palavra-chave infer dentro de um Conditional Type no TypeScript?",
    "options": [
      "Forçar a inferência de tipos genéricos implícitos em chamadas de construtores de classes abstratas.",
      "Declarar uma variável mutável que pode ser reatribuída dentro do escopo do tipo condicional.",
      "Permitir declarar e extrair/capturar um tipo dentro da cláusula extends de um Conditional Type.",
      "Marcar um tipo genérico como obsoleto, emitindo um aviso no console do compilador.",
      "Executar uma conversão de tipo durante a execução do programa."
    ],
    "answer": 2,
    "explanation": "infer permite capturar um tipo dentro da condição, para reutilizá-lo no ramo correspondente do tipo condicional."
  },
  {
    "id": 14,
    "topic": "NestJS",
    "question": "No ciclo de vida de uma requisição no NestJS, em qual momento um Guard que implementa CanActivate é executado e qual é seu principal propósito?",
    "options": [
      "Após o Controller processar a rota, modificando o corpo da resposta HTTP.",
      "Antes do Middleware global, com a finalidade exclusiva de abrir conexões com o banco de dados.",
      "Durante a validação de payloads (DTO) usando class-validator.",
      "Após os Middlewares e antes dos Pipes e Interceptors, determinando se uma requisição deve ser tratada pela rota (autorização/autenticação).",
      "Depois que a resposta HTTP já foi enviada ao cliente."
    ],
    "answer": 3,
    "explanation": "Guards são executados depois dos middlewares e antes dos pipes e interceptors, decidindo se a rota pode prosseguir."
  },
  {
    "id": 15,
    "topic": "NestJS",
    "question": "Ao implementar um NestInterceptor utilizando operadores do RxJS como map ou tap na stream retornada por next.handle(), qual é a maior vantagem desse modelo reativo?",
    "options": [
      "Permite interceptar, transformar ou inspecionar de forma não bloqueante a resposta assíncrona que sai do controller e o fluxo da execução.",
      "Força o NestJS a rodar todas as operações de I/O em threads separadas da CPU de forma síncrona.",
      "Substitui obrigatoriamente a necessidade de usar Exception Filters em toda a aplicação.",
      "Impede que o controller retorne objetos JSON, forçando o uso exclusivo de Buffers binários.",
      "Faz com que todos os métodos do controller sejam executados duas vezes."
    ],
    "answer": 0,
    "explanation": "O Observable retornado por next.handle() pode ser composto com operadores RxJS para inspecionar ou transformar o fluxo da resposta."
  },
  {
    "id": 16,
    "topic": "NestJS",
    "question": "Ao criar um ExceptionFilter personalizado no NestJS e precisar acessar o objeto de resposta nativo (Express ou Fastify), qual método do ArgumentsHost deve ser chamado?",
    "options": [
      "host.getExpressResponse() diretamente na raiz do objeto host.",
      "host.switchToHttp().getResponse() e host.switchToHttp().getRequest().",
      "host.getArgByIndex(0) de forma arbitrária sem verificar o tipo de canal.",
      "host.switchToWs().getClient() independentemente de a rota ser HTTP ou WebSocket.",
      "host.switchToRpc().getContext() para obter a resposta HTTP."
    ],
    "answer": 1,
    "explanation": "switchToHttp() seleciona o contexto HTTP, permitindo acessar request e response com getRequest() e getResponse()."
  },
  {
    "id": 17,
    "topic": "React",
    "question": "Por que o uso excessivo e indiscriminado de useCallback e useMemo em todos os componentes e funções do React pode prejudicar a performance?",
    "options": [
      "Porque causam vazamentos de memória permanentes na árvore do DOM real do navegador.",
      "Porque convertem componentes funcionais assíncronos em componentes de classe síncronos.",
      "O custo de alocação de memória e das comparações de dependências (Object.is) pode superar o ganho de evitar a recriação da função ou objeto.",
      "Porque impedem que o React dispare atualizações de estado via setState.",
      "Porque desativam automaticamente a reconciliação do React."
    ],
    "answer": 2,
    "explanation": "Memoização também tem custo: guardar valores e comparar dependências pode ser mais caro do que simplesmente recriar uma função ou objeto."
  },
  {
    "id": 18,
    "topic": "React",
    "question": "Qual é a estratégia mais recomendada para reduzir renderizações em cascata desnecessárias quando um grande objeto de estado é compartilhado via Context API no React?",
    "options": [
      "Dividir o contexto em múltiplos contextos menores e especializados.",
      "Envolver todos os componentes filhos diretamente com React.forwardRef e useImperativeHandle.",
      "Desativar o modo estrito (React.StrictMode) na raiz da aplicação.",
      "Persistir o estado global em localStorage a cada renderização para evitar que o React use a memória RAM.",
      "Substituir todos os componentes por elementos HTML sem estado."
    ],
    "answer": 0,
    "explanation": "Separar contextos por domínio ou responsabilidade evita que componentes consumidores recebam atualizações que não precisam."
  },
  {
    "id": 19,
    "topic": "React",
    "question": "Ao criar um Custom Hook que registra um event listener global (window.addEventListener) ou um setInterval, o que deve ser feito para evitar vazamentos de memória?",
    "options": [
      "Retornar uma nova Promise resolvida na última linha do Custom Hook.",
      "Retornar uma função de limpeza (cleanup) dentro do useEffect que remove o listener ou limpa o interval.",
      "Armazenar a referência do listener diretamente em uma variável global do módulo.",
      "Forçar o recarregamento da aba do navegador utilizando window.location.reload().",
      "Executar o listener novamente a cada renderização, sem removê-lo."
    ],
    "answer": 1,
    "explanation": "A função de cleanup do useEffect deve remover o event listener ou chamar clearInterval quando o efeito for limpo."
  },
  {
    "id": 20,
    "topic": "React",
    "question": "No React 18+, qual é o principal objetivo do hook useTransition (e da função startTransition) ao lidar com atualizações de estado pesadas?",
    "options": [
      "Automatizar requisições HTTP em segundo plano via WebSockets sem Fetch ou Axios.",
      "Substituir o useEffect para sincronizar o estado local com a URL do navegador.",
      "Garantir que a renderização ocorra de forma síncrona e bloqueante no servidor (SSR).",
      "Marcar atualizações de estado como não urgentes, permitindo que a UI permaneça responsiva enquanto um cálculo ou renderização pesada acontece.",
      "Impedir que o usuário digite em campos enquanto a atualização é processada."
    ],
    "answer": 3,
    "explanation": "startTransition marca atualizações como não urgentes, permitindo que atualizações prioritárias, como a digitação, continuem responsivas."
  }
];
