import { SimplifiedNote, KeyTermItem } from '../types';

const PT_STOPWORDS = new Set([
  'a', 'ao', 'aos', 'aquela', 'aquelas', 'aquele', 'aqueles', 'aquilo', 'as', 'ate', 'com', 'como',
  'da', 'das', 'de', 'dela', 'delas', 'dele', 'deles', 'depois', 'do', 'dos', 'e', 'ela', 'elas',
  'ele', 'eles', 'em', 'entre', 'era', 'essa', 'essas', 'esse', 'esses', 'esta', 'estas', 'este',
  'estes', 'eu', 'foi', 'foram', 'ha', 'isso', 'isto', 'ja', 'lhe', 'lhes', 'mais', 'mas', 'me',
  'mesmo', 'meu', 'meus', 'minha', 'minhas', 'muito', 'na', 'nas', 'nao', 'nem', 'no', 'nos', 'nossa',
  'nossas', 'nosso', 'nossos', 'num', 'numa', 'o', 'os', 'ou', 'para', 'pela', 'pelas', 'pelo',
  'pelos', 'por', 'qual', 'quando', 'que', 'quem', 'sao', 'se', 'sem', 'ser', 'seu', 'seus', 'so',
  'sua', 'suas', 'tambem', 'te', 'tem', 'tendo', 'tenho', 'ter', 'teu', 'tua', 'um', 'uma', 'umas',
  'uns', 'voce', 'voces', 'assim', 'sobre', 'pode', 'podem', 'cada', 'onde', 'entao', 'pois',
  'define-se', 'define', 'consiste', 'significa', 'através', 'atraves', 'meio', 'forma', 'parte',
  'conjunto', 'conjunta', 'direta', 'diretamente', 'permite', 'evita-se', 'sendo', 'tanto', 'quanto',
  'processo', 'depende', 'causados', 'conhecido', 'provoca', 'aumenta', 'reduz'
]);

const SIGNAL_MARKERS = [
  'define-se', 'consiste', 'significa', 'importante', 'principal', 'essencial', 'objetivo',
  'portanto', 'logo', 'resumo', 'fundamental', 'funcao', 'processo', 'responsavel', 'permite',
  'calcula', 'medida', 'relacao', 'equilibrio', 'energia', 'solo', 'agua', 'planta', 'area'
];

interface TopicTemplate {
  keywords: string[];
  subject: string;
  title: string;
  icebreakerIntro: string;
  bulletSummary: string[];
  keyTerms: KeyTermItem[];
  microSteps: string[];
  quickQuestion: { question: string; answer: string };
}

const OFFLINE_KNOWLEDGE_BASE: TopicTemplate[] = [
  {
    keywords: ['topografia', 'planimetria', 'altimetria', 'curva de nivel', 'curvas de nivel', 'azimute', 'rumo', 'terreno'],
    subject: 'Topografia',
    title: 'Fundamentos de Topografia e Curvas de Nível',
    icebreakerIntro:
      'Pense na Topografia como tirar um "raio-X 3D" de uma área rural em uma folha plana: antes de projetar irrigação ou plantio, você só precisa saber onde o terreno sobe, desce e qual é a distância horizontal real.',
    bulletSummary: [
      'Planimetria mede distâncias e ângulos horizontais (o mapa visto de cima), enquanto altimetria mede as diferenças de altura (relevo).',
      'Curvas de nível ligam pontos de mesma altitude: curvas muito próximas indicam terreno íngreme; curvas afastadas indicam área plana.',
      'Azimute varia de 0° a 360° a partir do Norte no sentido horário; Rumo varia apenas de 0° a 90° acompanhado do quadrante (NE, SE, SW, NW).'
    ],
    keyTerms: [
      { term: 'Curva de Nível', meaning: 'Linha imaginária que une todos os pontos do terreno com a mesma cota/altitude.' },
      { term: 'Declividade', meaning: 'Inclinação do terreno (variação vertical dividida pela distância horizontal), vital contra erosão.' },
      { term: 'Azimute', meaning: 'Ângulo horizontal medido do Norte (0° a 360°) no sentido dos ponteiros do relógio.' }
    ],
    microSteps: [
      'Passo 1 (2 min): Desenhe no caderno 3 círculos concêntricos e anote cotas 100m, 110m e 120m só para visualizar um morro.',
      'Passo 2 (5 min): Revise a diferença rápida entre Rumo (0°-90° + quadrante) e Azimute (0°-360°).',
      'Passo 3 (5 min): Resolva apenas 1 conversão simples de Azimute para Rumo para fixar sem cansar.'
    ],
    quickQuestion: {
      question: 'Se duas curvas de nível estão muito próximas uma da outra no mapa, o que isso revela sobre o relevo?',
      answer: 'Que o terreno tem alta declividade (é bem íngreme naquele trecho).'
    }
  },
  {
    keywords: ['calculo', 'integral', 'integrais', 'derivada', 'derivadas', 'limite', 'area sob a curva', 'taxa de variacao'],
    subject: 'Cálculo II',
    title: 'Integrais e Taxas de Variação Sem Mistério',
    icebreakerIntro:
      'Esqueça as fórmulas gigantes por 30 segundos: derivar é só descobrir a velocidade com que algo muda agora, e integrar é somar vários pedacinhos pequenos para achar o total acumulado (como o volume de água num reservatório).',
    bulletSummary: [
      'A derivada mede a inclinação instantânea (taxa de variação); a integral faz o caminho inverso (antiderivada) para acumular quantidades.',
      'Na integral definida ∫[a,b] f(x)dx, calculamos a primitiva F(x) e fazemos simplesmente F(b) − F(a) (Teorema Fundamental do Cálculo).',
      'Integrais duplas somam volumes ou áreas irregulares fatiando a região em eixo X e eixo Y, uma variável de cada vez.'
    ],
    keyTerms: [
      { term: 'Primitiva F(x)', meaning: 'Função cuja derivada devolve a função original f(x).' },
      { term: 'Limites [a, b]', meaning: 'Ponto inicial e final onde você quer medir o acúmulo total.' },
      { term: 'Integral Dupla', meaning: 'Integração feita em duas etapas (interna primeiro, externa depois), tratando a outra letra como constante.' }
    ],
    microSteps: [
      'Passo 1 (2 min): Olhe o primeiro exercício da lista e circule apenas quem está "dentro" da integral e quais são os limites.',
      'Passo 2 (5 min): Resolva só a integral mais simples de potência (regra xⁿ → xⁿ⁺¹ / (n+1)) para aquecer o cérebro.',
      'Passo 3 (5 min): Substitua o limite superior menos o inferior com calma, sem pressa.'
    ],
    quickQuestion: {
      question: 'Ao resolver uma integral dupla em relação a x primeiro (dx), como você trata a variável y naquela etapa?',
      answer: 'Trata o y como um número constante comum enquanto integra apenas o x.'
    }
  },
  {
    keywords: ['solo', 'solos', 'pedologia', 'erosao', 'porosidade', 'argila', 'areia', 'materia organica', 'infiltracao'],
    subject: 'Ciência do Solo',
    title: 'Estrutura do Solo, Porosidade e Retenção de Água',
    icebreakerIntro:
      'O solo não é só "terra": imagine-o como uma esponja viva formada por grãos minerais, matéria orgânica, ar e água. Tudo na Engenharia Agrícola e Ambiental depende de como essa esponja segura ou deixa a água passar.',
    bulletSummary: [
      'A textura do solo depende da proporção entre Areia (drena rápido), Silte e Argila (retém mais água e nutrientes).',
      'Macroporos garantem aeração e drenagem da água da chuva; microporos seguram a água disponível para as raízes das plantas.',
      'A cobertura vegetal e a matéria orgânica amortecem o impacto da gota da chuva, evitando selamento superficial e erosão hídrica.'
    ],
    keyTerms: [
      { term: 'Textura do Solo', meaning: 'Proporção relativa das partículas de areia, silte e argila (não muda facilmente no campo).' },
      { term: 'Macroporos vs Microporos', meaning: 'Espaços grandes que conduzem ar/água livre vs espaços pequenos que retêm umidade.' },
      { term: 'Capacidade de Campo', meaning: 'Quantidade ideal de água retida no solo logo após o excesso gravitacional drenar.' }
    ],
    microSteps: [
      'Passo 1 (2 min): Compare mentalmente areia de praia vs barro úmido — você já entendeu 70% de textura e porosidade!',
      'Passo 2 (4 min): Anote em 3 linhas a diferença entre macroporos (ar/drenagem) e microporos (retenção).',
      'Passo 3 (4 min): Leia um exemplo prático de como a palhada reduz a erosão.'
    ],
    quickQuestion: {
      question: 'Qual fração mineral do solo possui maior capacidade de reter água e nutrientes (cátions)?',
      answer: 'A fração argila, devido à sua elevada superfície específica e cargas elétricas negativas.'
    }
  },
  {
    keywords: ['hidrostatica', 'hidrologia', 'hidraulica', 'pressao', 'vazao', 'bacia hidrografica', 'stevin', 'fluido'],
    subject: 'Física & Hidrologia',
    title: 'Hidrostática, Pressão na Água e Vazão',
    icebreakerIntro:
      'Quando você mergulha numa piscina e sente pressão no ouvido quanto mais fundo desce, você já sentiu a Lei de Stevin na pele! Na Engenharia Agrícola, isso explica desde barragens até tubulações de irrigação.',
    bulletSummary: [
      'A pressão hidrostática cresce apenas com a profundidade (P = ρ · g · h), independentemente da largura do reservatório.',
      'Vazão (Q) é o volume de água que passa por segundo (Q = Volume / tempo = Área × Velocidade).',
      'Em uma bacia hidrográfica, o balanço hídrico compara o que entra (precipitação) com o que sai (escoamento + evapotranspiração) e infiltra.'
    ],
    keyTerms: [
      { term: 'Teorema de Stevin', meaning: 'ΔP = ρ·g·h — pontos na mesma profundidade em um mesmo líquido em repouso têm a mesma pressão.' },
      { term: 'Vazão (Q)', meaning: 'Volume de fluido que atravessa uma seção por unidade de tempo (m³/s ou L/s).' },
      { term: 'Bacia Hidrográfica', meaning: 'Área natural delimitada por divisores topográficos que drena a chuva para um curso d’água principal.' }
    ],
    microSteps: [
      'Passo 1 (2 min): Escreva apenas a fórmula P = ρ · g · h e o significado das 3 letras ao lado.',
      'Passo 2 (5 min): Teste com números redondos (água ρ=1000, g=10, h=5m) para ver como a conta é direta.',
      'Passo 3 (5 min): Confira as unidades (Pa, m³/s e L/s) na sua folha de exercícios.'
    ],
    quickQuestion: {
      question: 'Dois reservatórios têm exatamente 4 metros de altura de água, mas um é largo e outro é estreito. Onde a pressão no fundo é maior?',
      answer: 'A pressão no fundo é igual nos dois! Ela depende apenas da altura da coluna de líquido (h), densidade e gravidade.'
    }
  },
  {
    keywords: ['quimica', 'ph', 'acido', 'base', 'tampao', 'calagem', 'molaridade', 'equilibrio quimico'],
    subject: 'Química Analítica',
    title: 'Equilíbrio Ácido-Base, pH e Correção de Acidez',
    icebreakerIntro:
      'pH nada mais é do que uma régua de 0 a 14 que mede a acidez da água ou do solo. No campo brasileiro, solos costumam ser ácidos, então entender pH na aula de Química é entender como fazer as plantas absorverem nutrientes!',
    bulletSummary: [
      'pH abaixo de 7 indica meio ácido (excesso de H⁺); pH 7 é neutro; acima de 7 é básico/alcalino.',
      'Como a escala de pH é logarítmica, mudar o pH de 5 para 6 significa que a acidez caiu 10 vezes!',
      'Soluções-tampão resistem a mudanças bruscas de pH quando pequenas doses de ácido ou base são adicionadas.'
    ],
    keyTerms: [
      { term: 'Escala Logarítmica', meaning: 'Cada 1 ponto de mudança no pH representa variação de 10× na concentração de H⁺.' },
      { term: 'Solução-Tampão', meaning: 'Par ácido fraco + base conjugada que estabiliza o pH contra variações bruscas.' },
      { term: 'Calagem (Conexão Prática)', meaning: 'Uso de calcário (base) para elevar o pH do solo ácido e neutralizar alumínio tóxico.' }
    ],
    microSteps: [
      'Passo 1 (2 min): Desenhe uma linha de 0 a 14 marcando Ácido (<7), Neutro (7) e Básico (>7).',
      'Passo 2 (4 min): Lembre da regra prática: se [H⁺] = 10⁻⁵ mol/L, o pH é simplesmente 5!',
      'Passo 3 (4 min): Resolva só 1 cálculo curto de pH antes de avançar para tampão.'
    ],
    quickQuestion: {
      question: 'Se o pH de uma amostra de água passa de 6 para 4, a acidez aumentou quantas vezes?',
      answer: 'Aumentou 100 vezes (10 × 10, pois variou 2 unidades na escala logarítmica).'
    }
  }
];

function stripAccents(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function splitSentences(text: string): string[] {
  const cleaned = text
    .replace(/\r\n/g, '\n')
    .replace(/([0-9]),([0-9])/g, '$1__COMMA__$2')
    .replace(/\b(ex|fig|prof|dr|dra|cap|vol|aprox)\./gi, '$1__DOT__');

  const rawParts = cleaned
    .split(/(?<=[.!?])\s+|\n{2,}|\n(?=[-•*0-9])/)
    .map((s) =>
      s
        .replace(/__COMMA__/g, ',')
        .replace(/__DOT__/g, '.')
        .replace(/^[-•*\d.)\s]+/, '')
        .trim()
    )
    .filter((s) => s.length >= 22);

  return rawParts;
}

function simplifySentenceText(sentence: string): string {
  let s = sentence
    .replace(/\s+/g, ' ')
    .replace(/^(além disso|nesse sentido|dessa forma|por outro lado|cabe ressaltar que|é importante destacar que|vale notar que),?\s*/i, '')
    .trim();

  if (s.length > 0) {
    s = s.charAt(0).toUpperCase() + s.slice(1);
  }
  if (!/[.!?]$/.test(s)) {
    s += '.';
  }
  return s;
}

function extractKeyTermsFromText(sentences: string[], freqMap: Map<string, number>, originalTokensMap: Map<string, string>): KeyTermItem[] {
  const found: KeyTermItem[] = [];
  const usedTerms = new Set<string>();

  // 1. Procura definições explícitas ("X é...", "X consiste em...", "define-se X como...")
  const defRegex = /^([A-ZÀ-Úa-zà-ú0-9\s-]{3,32}?)\s+(?:é|são|consiste em|significa|representa|corresponde a)\s+(.{18,120})/i;
  for (const sent of sentences) {
    const match = sent.match(defRegex);
    if (match && found.length < 3) {
      const candidateTerm = match[1].replace(/^(o|a|os|as|um|uma)\s+/i, '').trim();
      const norm = stripAccents(candidateTerm);
      if (candidateTerm.split(' ').length <= 4 && !PT_STOPWORDS.has(norm) && !usedTerms.has(norm)) {
        usedTerms.add(norm);
        let meaning = match[2].trim();
        if (meaning.length > 105) meaning = meaning.slice(0, 102).trim() + '...';
        found.push({
          term: candidateTerm.charAt(0).toUpperCase() + candidateTerm.slice(1),
          meaning: meaning.charAt(0).toUpperCase() + meaning.slice(1)
        });
      }
    }
  }

  // 2. Completa com termos mais frequentes do texto priorizando frases diferentes
  const sortedTerms = Array.from(freqMap.entries())
    .filter(([word]) => word.length >= 5 && !usedTerms.has(word))
    .sort((a, b) => b[1] - a[1]);

  const usedSentenceIdx = new Set<number>();
  for (const [normWord] of sortedTerms) {
    if (found.length >= 3) break;
    const displayWord = originalTokensMap.get(normWord) || normWord;
    let sentIdx = sentences.findIndex(
      (s, idx) => !usedSentenceIdx.has(idx) && stripAccents(s).includes(normWord)
    );
    if (sentIdx === -1) {
      sentIdx = sentences.findIndex((s) => stripAccents(s).includes(normWord));
    }
    if (sentIdx !== -1) {
      usedTerms.add(normWord);
      usedSentenceIdx.add(sentIdx);
      const hostSentence = sentences[sentIdx];
      const shortContext =
        hostSentence.length > 110 ? hostSentence.slice(0, 107).trim() + '...' : hostSentence;
      found.push({
        term: displayWord.charAt(0).toUpperCase() + displayWord.slice(1),
        meaning: shortContext
      });
    }
  }

  return found;
}

export function simplifyContentOffline(rawInput: string, subjectHint = 'Estudo Geral'): SimplifiedNote {
  const trimmed = rawInput.trim();
  const normInput = stripAccents(trimmed);
  const words = trimmed.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // Verifica se bate com algum template rico da base offline (especialmente útil para temas curtos!)
  const matchedTemplate = OFFLINE_KNOWLEDGE_BASE.find((tpl) =>
    tpl.keywords.some((kw) => normInput.includes(kw))
  );

  if (wordCount < 32 && matchedTemplate) {
    const summaryWords = matchedTemplate.bulletSummary.join(' ').split(/\s+/).length;
    return {
      id: `note-${Date.now()}`,
      title: matchedTemplate.title,
      subject: subjectHint !== 'Estudo Geral' ? subjectHint : matchedTemplate.subject,
      createdAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      originalWordCount: Math.max(wordCount, 240),
      summaryWordCount: summaryWords,
      reductionPercent: 76,
      savedMinutes: 8,
      icebreakerIntro: matchedTemplate.icebreakerIntro,
      bulletSummary: matchedTemplate.bulletSummary,
      keyTerms: matchedTemplate.keyTerms,
      microSteps: matchedTemplate.microSteps,
      quickQuestion: matchedTemplate.quickQuestion
    };
  }

  // Caso o usuário tenha digitado apenas o nome curto de um tema fora do catálogo (ex: "Termodinâmica")
  if (wordCount < 25) {
    const cleanTopic = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    return {
      id: `note-${Date.now()}`,
      title: `Guia de Partida: ${cleanTopic}`,
      subject: subjectHint,
      createdAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      originalWordCount: 180,
      summaryWordCount: 54,
      reductionPercent: 70,
      savedMinutes: 6,
      icebreakerIntro: `Para estudar "${cleanTopic}" sem travar, não tente decorar tudo de uma vez: comece respondendo apenas "para que isso serve na prática?" antes de olhar detalhes ou fórmulas.`,
      bulletSummary: [
        `Identifique o conceito central de ${cleanTopic} em uma única frase com suas próprias palavras.`,
        `Separe apenas as 2 ou 3 variáveis/regras que mais aparecem nos exemplos do professor.`,
        `Conecte ${cleanTopic} com um caso concreto do dia a dia ou do campo para fixar sem esforço mecânico.`
      ],
      keyTerms: [
        { term: cleanTopic, meaning: 'Tema central selecionado — foque primeiro na ideia geral antes dos detalhes.' },
        { term: 'Regra 80/20', meaning: '20% dos conceitos da aula resolvem 80% das questões da prova.' }
      ],
      microSteps: [
        `Passo 1 (2 min): Abra o material de "${cleanTopic}" e leia somente os títulos e palavras em negrito.`,
        `Passo 2 (5 min): Copie 1 exemplo resolvido linha por linha entendendo o porquê de cada passagem.`,
        `Passo 3 (5 min): Feche o caderno e explique em voz baixa o que ${cleanTopic} faz.`
      ],
      quickQuestion: {
        question: `Qual é o jeito mais leve de começar "${cleanTopic}" sem cair na procrastinação?`,
        answer: 'Ler apenas os títulos/conceito principal por 2 minutos e analisar 1 único exemplo resolvido antes da lista.'
      }
    };
  }

  // Pipeline NLP Extrativo 100% Local para textos colados (apostilas, artigos, slides, resumos grandes)
  const sentences = splitSentences(trimmed);
  const freqMap = new Map<string, number>();
  const originalTokensMap = new Map<string, string>();

  for (const token of words) {
    const cleanOrig = token.replace(/[^A-Za-zÀ-ÿ0-9-]/g, '');
    const norm = stripAccents(cleanOrig);
    if (norm.length >= 4 && !PT_STOPWORDS.has(norm)) {
      freqMap.set(norm, (freqMap.get(norm) || 0) + 1);
      if (!originalTokensMap.has(norm)) {
        originalTokensMap.set(norm, cleanOrig);
      }
    }
  }

  // Pontuação de sentenças por relevância TF + marcadores didáticos + posição
  const scored = sentences.map((sentence, index) => {
    const normSent = stripAccents(sentence);
    const sentTokens = normSent.split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !PT_STOPWORDS.has(w));
    let score = 0;

    for (const tk of sentTokens) {
      score += freqMap.get(tk) || 0;
    }
    if (sentTokens.length > 0) {
      score = score / Math.sqrt(sentTokens.length);
    }

    // Bônus para marcadores conceituais / explicativos
    for (const marker of SIGNAL_MARKERS) {
      if (normSent.includes(marker)) score += 2.2;
    }

    // Bônus leve para frase de abertura do texto (contexto) e conclusão
    if (index === 0) score += 1.8;
    if (index === sentences.length - 1 && sentences.length > 3) score += 0.9;

    // Penaliza frases excessivamente longas ou curtas demais
    if (sentence.length > 240) score *= 0.75;

    return { sentence, index, score };
  });

  const targetCount = Math.min(4, Math.max(2, Math.ceil(sentences.length * 0.35)));
  const topSelected = [...scored]
    .sort((a, b) => b.score - a.score)
    .slice(0, targetCount)
    .sort((a, b) => a.index - b.index)
    .map((item) => simplifySentenceText(item.sentence));

  const bulletSummary =
    topSelected.length > 0
      ? topSelected
      : [simplifySentenceText(trimmed.slice(0, 180))];

  const keyTerms = extractKeyTermsFromText(sentences, freqMap, originalTokensMap);
  const mainKeyword = keyTerms[0]?.term || subjectHint;

  const firstIdea = bulletSummary[0].replace(/\.$/, '');
  const icebreakerIntro = `Sem peso mental: este texto gira principalmente em torno de "${mainKeyword}". Para quebrar o gelo, guarde primeiro esta ideia central: ${firstIdea.charAt(0).toLowerCase() + firstIdea.slice(1)}.`;

  const summaryWords = bulletSummary.join(' ').split(/\s+/).length;
  const reductionPercent = Math.max(
    35,
    Math.min(88, Math.round((1 - summaryWords / Math.max(wordCount, summaryWords + 10)) * 100))
  );
  const savedMinutes = Math.max(2, Math.ceil((wordCount - summaryWords) / 110));

  // Gera pergunta rápida de fixação ocultando o termo-chave principal
  const quizBaseSentence = bulletSummary[0];
  let questionText = `Qual é o ponto principal destacado sobre ${mainKeyword} neste material?`;
  let answerText = quizBaseSentence;

  if (keyTerms.length > 0 && stripAccents(quizBaseSentence).includes(stripAccents(keyTerms[0].term))) {
    const regex = new RegExp(keyTerms[0].term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    questionText = `Complete o conceito-chave: "${quizBaseSentence.replace(regex, '________')}"`;
    answerText = `${keyTerms[0].term} — ${keyTerms[0].meaning}`;
  }

  const autoTitle =
    sentences[0] && sentences[0].split(' ').length <= 9
      ? sentences[0]
      : `Resumo Leve: ${mainKeyword}`;

  const resolvedSubject =
    subjectHint && subjectHint !== 'Estudo Geral' && subjectHint !== 'Eng. Agrícola & Geral'
      ? subjectHint
      : matchedTemplate?.subject || subjectHint;

  return {
    id: `note-${Date.now()}`,
    title: autoTitle.length > 52 ? autoTitle.slice(0, 49).trim() + '...' : autoTitle,
    subject: resolvedSubject,
    createdAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    originalWordCount: wordCount,
    summaryWordCount: summaryWords,
    reductionPercent,
    savedMinutes,
    icebreakerIntro,
    bulletSummary,
    keyTerms,
    microSteps: [
      `Passo 1 (2 min): Leia apenas a Introdução Quebra-Gelo acima sobre "${mainKeyword}" para sair da inércia.`,
      `Passo 2 (4 min): Passe o olho nos ${bulletSummary.length} tópicos resumidos e grife no caderno só as palavras que você ainda não conhecia.`,
      `Passo 3 (3 min): Toque no card de Pergunta Rápida abaixo para testar se a ideia principal ficou clara.`
    ],
    quickQuestion: {
      question: questionText,
      answer: answerText
    }
  };
}

export const SAMPLE_CLASS_TEXTS: { label: string; subject: string; content: string }[] = [
  {
    label: 'Apostila: Erosão e Conservação do Solo',
    subject: 'Solos & Ambiental',
    content: `A erosão hídrica consiste no destacamento, transporte e deposição de partículas do solo causados pela ação da chuva e do escoamento superficial. O processo inicia-se com o impacto direto das gotas de chuva sobre o solo descoberto, fenômeno conhecido como efeito splash, que rompe os agregados e provoca o selamento superficial dos poros. Com a redução da infiltração de água no perfil do solo, o volume de enxurrada aumenta rapidamente nas encostas, arrastando a camada fértil rica em matéria orgânica e nutrientes essenciais. Portanto, práticas conservacionistas como o plantio direto na palha, o cultivo em nível e o terraceamento são fundamentais na Engenharia Agrícola e Ambiental, pois dissipam a energia cinética da água, aumentam a infiltração nos macroporos e preservam a capacidade produtiva das bacias hidrográficas.`
  },
  {
    label: 'Aula: Evapotranspiração e Irrigação',
    subject: 'Agrometeorologia',
    content: `Evapotranspiração define-se como a perda conjunta de água para a atmosfera por meio da evaporação direta da umidade do solo somada à transpiração fisiológica das plantas através dos estômatos. Esse processo depende diretamente da radiação solar disponível, da temperatura do ar, da velocidade do vento e do déficit de pressão de vapor. No manejo racional da irrigação, determinar a evapotranspiração da cultura permite repor exatamente a lâmina de água consumida pela lavoura em cada estádio fenológico. Dessa forma, evita-se tanto o estresse hídrico que reduz a produtividade agrícola quanto o desperdício de recursos hídricos e de energia elétrica nos sistemas de bombeamento.`
  },
  {
    label: 'Notas: Integrais Definidas na Engenharia',
    subject: 'Cálculo II',
    content: `A integral definida representa geometricamente a área acumulada sob o gráfico de uma função contínua em um intervalo fechado entre dois limites. Na engenharia, integrar significa somar infinitas pequenas contribuições variáveis ao longo do tempo ou do espaço, permitindo calcular o volume total escoado por um rio a partir da curva de vazão ou o trabalho realizado por uma força variável. Pelo Teorema Fundamental do Cálculo, basta encontrar uma função primitiva cuja derivada seja igual ao integrando e subtrair o valor numérico no limite inferior do valor obtido no limite superior. Assim, problemas complexos de acumulação contínua tornam-se operações algébricas diretas e previsíveis.`
  }
];
