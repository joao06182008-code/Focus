import { StudyTask, SimplifiedNote, UserStats, EnergyLevel } from '../types';

export const INITIAL_TASKS: StudyTask[] = [
  {
    id: 'task-1',
    title: 'Integrais Duplas — Lista 02',
    subject: 'Cálculo II',
    alarmTime: '14:00',
    alarmEnabled: true,
    completed: false,
    microIntro:
      'Não encare a lista inteira agora! Uma integral dupla é só resolver uma integral simples de dentro primeiro (tratando a outra letra como número fixo) e depois a de fora.',
    summaryPoints: [
      'Resolva sempre de dentro para fora: olhe primeiro se o diferencial interno é dx ou dy.',
      'Enquanto integra x, qualquer y multiplicando funciona como um número constante comum.',
      'Substitua o limite superior menos o inferior com calma antes de partir para a integral externa.'
    ],
    firstMicroStep:
      'Abra o caderno, copie apenas o enunciado da Questão 1 e circule qual integral está por dentro — sem fazer conta ainda.',
    estimatedMinutes: 20,
    ignitionCount: 1
  },
  {
    id: 'task-2',
    title: 'Curvas de Nível e Declividade',
    subject: 'Topografia',
    alarmTime: '16:30',
    alarmEnabled: true,
    completed: false,
    microIntro:
      'Pense nas curvas de nível como fatias horizontais de um morro vistas de cima: quanto mais próximas as linhas no mapa, mais íngreme é o terreno no campo.',
    summaryPoints: [
      'Curvas de nível unem pontos de mesma cota (altitude) e nunca se cruzam em terrenos comuns.',
      'Linhas bem juntas = rampa forte (risco maior de erosão); linhas espaçadas = área suave/plana.',
      'Declividade (%) = (Diferença de Nível Δh / Distância Horizontal) × 100.'
    ],
    firstMicroStep:
      'Leia apenas os 3 tópicos resumidos desta tarefa e anote a fórmula de Declividade (%) no topo da folha.',
    estimatedMinutes: 15,
    ignitionCount: 0
  },
  {
    id: 'task-3',
    title: 'Equilíbrio Ácido-Base e pH do Solo',
    subject: 'Química Analítica',
    alarmTime: '19:30',
    alarmEnabled: true,
    completed: false,
    microIntro:
      'pH é só uma régua de 0 a 14 para medir acidez. Na Engenharia Agrícola, entender isso explica por que aplicamos calcário para corrigir solos ácidos!',
    summaryPoints: [
      'pH < 7 é ácido, pH = 7 é neutro e pH > 7 é alcalino/básico.',
      'Escala logarítmica: cair de pH 6 para pH 5 significa acidez 10 vezes maior.',
      'Soluções-tampão seguram o pH estável mesmo quando entra um pouco de ácido ou base.'
    ],
    firstMicroStep:
      'Desenhe uma régua rápida de 0 a 14 no caderno marcando Ácido, Neutro e Básico e revise 1 exemplo resolvido.',
    estimatedMinutes: 15,
    ignitionCount: 0
  },
  {
    id: 'task-4',
    title: 'Revisão: Porosidade e Infiltração',
    subject: 'Ciência do Solo',
    alarmTime: '10:00',
    alarmEnabled: false,
    completed: true,
    microIntro:
      'Imagine o solo como uma esponja: macroporos deixam a água drenar e o ar entrar; microporos seguram a umidade para a planta beber.',
    summaryPoints: [
      'Solos arenosos têm mais macroporos (drenam rápido, retêm pouca água).',
      'Solos argilosos têm muitos microporos (alta retenção de água e nutrientes).',
      'Palhada sobre o solo evita o impacto direto da chuva e preserva a infiltração.'
    ],
    firstMicroStep: 'Releia em 1 minuto a diferença entre macroporos e microporos.',
    estimatedMinutes: 10,
    ignitionCount: 1
  }
];

export const INITIAL_NOTES: SimplifiedNote[] = [
  {
    id: 'note-seed-1',
    title: 'Resumo Leve: Erosão Hídrica e Cobertura Vegetal',
    subject: 'Solos & Ambiental',
    createdAt: 'Ontem',
    originalWordCount: 310,
    summaryWordCount: 68,
    reductionPercent: 78,
    savedMinutes: 9,
    icebreakerIntro:
      'Sem peso mental: toda erosão hídrica começa na batida de uma gota de chuva em solo nu. Proteger o solo com palhada ou cobertura viva amortece esse golpe e faz a água infiltrar em vez de escorrer.',
    bulletSummary: [
      'O impacto direto da gota de chuva (efeito splash) quebra agregados do solo e entope os poros superficiais.',
      'Com menos infiltração, sobra mais enxurrada descendo a encosta e levando nutrientes embora.',
      'Plantio direto, curvas de nível e terraceamento freiam a água e protegem a bacia hidrográfica.'
    ],
    keyTerms: [
      { term: 'Efeito Splash', meaning: 'Desagregação inicial das partículas do solo pelo impacto direto das gotas de chuva.' },
      { term: 'Plantio Direto', meaning: 'Manejo conservacionista que mantém palhada protetora sobre a superfície do solo.' }
    ],
    microSteps: [
      'Passo 1 (2 min): Leia a Introdução Quebra-Gelo acima para visualizar o caminho da gota de chuva.',
      'Passo 2 (3 min): Grife os 3 métodos conservacionistas citados no último tópico.',
      'Passo 3 (2 min): Responda mentalmente à Pergunta Rápida abaixo.'
    ],
    quickQuestion: {
      question: 'Por que manter palhada na superfície do solo reduz drasticamente a erosão hídrica?',
      answer: 'Porque amortece o impacto direto das gotas de chuva (efeito splash), evitando o selamento dos poros e aumentando a infiltração.'
    }
  }
];

export const INITIAL_STATS: UserStats = {
  userName: 'Leonardo da Rocha',
  userCourse: 'Eng. Agrícola e Ambiental • 2º Período',
  streakDays: 4,
  procrastinationsDefeated: 3,
  focusedMinutesToday: 12,
  summariesGenerated: 1,
  mentalMinutesSaved: 9,
  unlockedBadges: ['quebra-gelo', 'simplificador'],
  historyLog: [
    {
      id: 'log-1',
      timestamp: '10:05',
      label: 'Concluiu revisão leve de Ciência do Solo',
      minutes: 10,
      type: 'complete'
    },
    {
      id: 'log-2',
      timestamp: 'Ontem',
      label: 'Simplificou apostila de Erosão Hídrica (-78% leitura)',
      minutes: 9,
      type: 'summary'
    }
  ]
};

export interface BadgeInfo {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const BADGE_CATALOG: BadgeInfo[] = [
  {
    id: 'quebra-gelo',
    title: 'Quebrou o Gelo',
    description: 'Usou o Modo 2 Minutos para sair da inércia sem ficar só pensando.',
    icon: '⚡'
  },
  {
    id: 'anti-alarme',
    title: 'Alarme Sem Soneca',
    description: 'Iniciou um estudo direto pela introdução leve do Alarme de Ignição.',
    icon: '🔔'
  },
  {
    id: 'simplificador',
    title: 'Mente Descomplicada',
    description: 'Transformou um conteúdo denso em introdução simples + resumo enxuto.',
    icon: '🌿'
  },
  {
    id: 'foco-15',
    title: 'Pegou Embalo',
    description: 'Acumulou pelo menos 15 minutos de foco leve no mesmo dia.',
    icon: '🚀'
  },
  {
    id: 'constancia',
    title: 'Zero Sobrecarga',
    description: 'Completou 3 vitórias contra a procrastinação respeitando sua energia.',
    icon: '🏆'
  }
];

export const COACH_MESSAGES: Record<EnergyLevel, string[]> = {
  low: [
    'Dia cansativo na faculdade? Tudo bem! No Modo Energia Baixa, ler o resumo de 2 minutos já mantém seu ritmo vivo sem esgotar sua cabeça.',
    'Quando o cansaço bate, a procrastinação vem porque a tarefa parece gigante. Diminuímos tudo hoje para micro-passos leves.',
    'Feito leve vale muito mais do que planejado perfeito e não começado. Só quebre o gelo por 2 minutinhos!'
  ],
  normal: [
    'Quando bater a vontade de enrolar ou ficar pensando demais, não negocie 1 hora de estudo: comprometa-se só com 2 minutos da introdução!',
    'Os alarmes comuns só cobram você; aqui cada lembrete já te entrega o primeiro passo mastigado para você não travar.',
    'Você não precisa entender o capítulo inteiro agora — entender a ideia central do resumo já resolve metade do caminho.'
  ],
  high: [
    'Energia ótima hoje! Aproveite para destravar logo a matéria mais pesada do 2º período usando a introdução rápida.',
    'Bom momento para colar aquele texto grande da aula na aba Simplificar e já deixar os resumos da semana prontos!',
    'Comece pelos 2 minutos de ignição e deixe o embalo natural levar você pelos próximos 20 minutos.'
  ]
};

export function getAdaptedMinutes(baseMinutes: number, energy: EnergyLevel): number {
  if (energy === 'low') return Math.max(5, Math.round(baseMinutes * 0.35));
  if (energy === 'high') return Math.round(baseMinutes * 1.25);
  return baseMinutes;
}
