// Motor Interativo — Apresentação: Três Anos de Feira de Multimídia (SESI SENAI)

const CHAPTERS = [
  {
    num: "01",
    shortTitle: "Abertura",
    headerTitle: "01 • Abertura — Três anos de conquistas",
    duration: "1,5 min",
    focus: "Impacto visual e contexto",
    color: "cyan",
    notes: "Fala sugerida: “Hoje vamos olhar para três anos de trabalho, criatividade e aprendizagem. Mais do que eventos, essas feiras representam o resultado de projetos construídos pelos nossos estudantes, desde a concepção até a apresentação ao público.”"
  },
  {
    num: "02",
    shortTitle: "I Feira — 2024",
    headerTitle: "02 • I Feira (2024) — Onde tudo começou",
    duration: "2 min",
    focus: "O nascimento da experiência",
    color: "purple",
    notes: "Destacar o marco inicial: foi a primeira vez que os protótipos saíram do laboratório para uma apresentação pública com famílias e professores. Enfatizar a mensagem central: o primeiro passo para transformar aprendizagem em experiência real."
  },
  {
    num: "03",
    shortTitle: "II Feira — 2025",
    headerTitle: "03 • II Feira (2025) — A consolidação",
    duration: "2 min",
    focus: "Consolidação dos projetos",
    color: "cyan",
    notes: "Mostrar o salto de organização em 28/11/2025: surgem jogos autorais com marca e estandes montados pelos estudantes (Brinqueduque, Georush, Rudá e Word Guessing), além da cobertura audiovisual oficial em vídeo."
  },
  {
    num: "04",
    shortTitle: "III Feira — 2026",
    headerTitle: "04 • III Feira (2026) — Expansão e maturidade",
    duration: "3 min",
    focus: "Expansão e maturidade",
    color: "emerald",
    notes: "Destacar a maturidade técnica de 03/12/2026: jogos completos em GameMaker e Unity 3D, arenas de playtest, campeonatos, palco ao vivo e cobertura ampliada (964 fotografias distribuídas entre Álbum Principal e 7 câmeras)."
  },
  {
    num: "05",
    shortTitle: "Comparativo das edições",
    headerTitle: "05 • Comparativo — Três edições, uma evolução",
    duration: "3 min",
    focus: "Resultados e evolução",
    color: "indigo",
    notes: "Percorrer as 5 cenas equivalentes (espaços, apresentação, explicação, playtest e comunidade) para evidenciar a evolução visualmente e depois alternar para a aba 'Indicadores & Gráficos', lembrando que os números de fotos referem-se aos registros publicados nas galerias."
  },
  {
    num: "06",
    shortTitle: "Aprendizagens",
    headerTitle: "06 • Aprendizagens — Competências desenvolvidas",
    duration: "2,5 min",
    focus: "Competências desenvolvidas",
    color: "purple",
    notes: "Conduzir a conversa do produto (os jogos) para o processo formativo: competências técnicas (Design e criatividade; Programação) caminhando lado a lado com competências socioemocionais (Trabalho em equipe; Comunicação)."
  },
  {
    num: "07",
    shortTitle: "Impacto pedagógico",
    headerTitle: "07 • Impacto Pedagógico — Integração e protagonismo",
    duration: "2,5 min",
    focus: "Integração e protagonismo",
    color: "cyan",
    notes: "Reforçar que a Feira não é um evento isolado, mas a materialização de um processo pedagógico baseado em aprendizagem prática, interdisciplinaridade, protagonismo estudantil e avaliação autêntica."
  },
  {
    num: "08",
    shortTitle: "Encerramento",
    headerTitle: "08 • Encerramento — Legado e próximos desafios",
    duration: "1,5 min",
    focus: "Legado e próximos desafios",
    color: "amber",
    notes: "Encerrar lendo a frase-síntese com pausa e agradecer nominalmente aos professores, estudantes, equipe pedagógica, gestão escolar, famílias e comunidade."
  },
  {
    num: "09",
    shortTitle: "Bastidores & Vídeos",
    headerTitle: "09 • Bastidores & Mão na Massa — 16 Fotos e 6 Vídeos",
    duration: "Extra",
    focus: "Montagem dos estandes e registros em vídeo",
    color: "amber",
    notes: "Tela independente com o making-of real da Feira: estudantes construindo a estrutura dos estandes, fixando banners e lonas, passagem de som no palco e a energia do evento em 6 vídeos originais e 16 fotografias."
  },
  {
    num: "10",
    shortTitle: "QR Code de Acesso",
    headerTitle: "10 • QR Code — Acesso Direto à Apresentação",
    duration: "Extra",
    focus: "Compartilhamento interativo pelo celular",
    color: "cyan",
    notes: "Deixe esta tela aberta no projetor ao final da reunião para que professores e equipe pedagógica possam apontar a câmera do celular e levar a apresentação completa, os vídeos e todas as 1.210 fotografias com eles."
  }
];

// Coleções fotográficas curadas para clique/ampliação direta nas telas
const CURATED_GALLERIES = {
  opening: [
    { src: "../assets/feira-2026/camera-3/foto_064.jpg", caption: "III Feira de Games 2026 — Arena principal e circulação do público na quadra SESI SENAI" },
    { src: "../assets/feira-2024/foto_011.jpg", caption: "I Feira de Games 2024 — O nascimento da experiência e primeiras mesas de protótipos" },
    { src: "../assets/feira-2025/foto_001.jpg", caption: "II Feira de Games 2025 — Estande temático Word Guessing e consolidação visual" },
    { src: "../assets/feira-2026/camera-2/foto_005.jpg", caption: "III Feira de Games 2026 — Estande Linha Ômega: expansão e maturidade" }
  ],
  y2024: [
    { src: "../assets/feira-2024/foto_011.jpg", caption: "I Feira 2024 — Organização inicial das estações na quadra" },
    { src: "../assets/feira-2024/foto_037.jpg", caption: "I Feira 2024 — Primeira exposição pública dos protótipos e cartazes" },
    { src: "../assets/feira-2024/foto_058.jpg", caption: "I Feira 2024 — Estudantes apresentando suas criações para docentes e gestão" },
    { src: "../assets/feira-2024/foto_053.jpg", caption: "I Feira 2024 — Demonstração dos protótipos nos computadores" },
    { src: "../assets/feira-2024/foto_105.jpg", caption: "I Feira 2024 — Participação de turmas e professores nos testes" }
  ],
  y2025: [
    { src: "../assets/feira-2025/foto_001.jpg", caption: "II Feira 2025 — Estande autoral Word Guessing organizado pelos estudantes" },
    { src: "../assets/feira-2025/foto_028.jpg", caption: "II Feira 2025 — Estande Georush com identidade visual própria" },
    { src: "../assets/feira-2025/foto_092.jpg", caption: "II Feira 2025 — Estande Rudá com ambientação temática" },
    { src: "../assets/feira-2025/foto_087.jpg", caption: "II Feira 2025 — Estande Lost Legacy montado pelos estudantes" },
    { src: "../assets/feira-2025/foto_015.jpg", caption: "II Feira 2025 — Cobertura audiovisual e entrevistas ao vivo" }
  ],
  y2026: [
    { src: "../assets/feira-2026/camera-2/foto_005.jpg", caption: "III Feira 2026 — Estande Linha Ômega estruturado pelos estudantes" },
    { src: "../assets/feira-2026/camera-1/foto_017.jpg", caption: "III Feira 2026 — Estande temático do jogo Missão EPI" },
    { src: "../assets/feira-2026/camera-3/foto_039.jpg", caption: "III Feira 2026 — Arena SafeLift com público experimentando os jogos" },
    { src: "../assets/feira-2026/camera-1/foto_033.jpg", caption: "III Feira 2026 — Jogos completos desenvolvidos pelas turmas (2D e 3D)" },
    { src: "../assets/feira-2026/camera-1/foto_055.jpg", caption: "III Feira 2026 — Apresentações ao vivo e integração cultural" },
    { src: "../assets/feira-2026/camera-3/foto_158.jpg", caption: "III Feira 2026 — Demonstrações tecnológicas com participação do público escolar" }
  ],
  skills: [
    { src: "../assets/feira-2026/camera-2/foto_013.jpg", caption: "Design e criatividade — Identidade visual, ambientação e direção de arte (UsinaTech)" },
    { src: "../assets/feira-2026/camera-2/foto_021.jpg", caption: "Programação — Lógica, mecânicas, interfaces funcionais e desenvolvimento em engines" },
    { src: "../assets/feira-2026/camera-1/foto_004.jpg", caption: "Trabalho em equipe — Planejamento, organização e colaboração durante todo o evento" },
    { src: "../assets/feira-2026/camera-3/foto_239.jpg", caption: "Comunicação — Apresentação, argumentação técnica e entrevistas ao vivo" }
  ],
  pedagogy: [
    { src: "../assets/feira-2026/camera-1/foto_033.jpg", caption: "Aprendizagem prática — Aplicação real de conhecimentos em jogos completos" },
    { src: "../assets/feira-2026/camera-2/foto_052.jpg", caption: "Interdisciplinaridade — Integração entre tecnologia, design, comunicação e experiências imersivas" },
    { src: "../assets/feira-2025/foto_074.jpg", caption: "Protagonismo — Estudantes responsáveis pela montagem, operação e apresentação dos estandes" },
    { src: "../assets/feira-2025/foto_083.jpg", caption: "Avaliação autêntica — Demonstração prática de competências diante de docentes e público" }
  ],
  closing: [
    { src: "../assets/feira-2026/geral/foto_193.jpg", caption: "III Feira de Multimídia 2026 — Protagonismo e celebração coletiva da turma" },
    { src: "../assets/feira-2026/geral/foto_176.jpg", caption: "Comunidade escolar reunida na III Feira de Multimídia — SESI SENAI" }
  ]
};

// 5 Cenas Equivalentes para o Comparativo Visual da Tela 05 (2024 × 2025 × 2026)
const COMPARISON_SCENES = [
  {
    id: "spaces",
    label: "1. Organização dos espaços",
    summary: "Das primeiras mesas de demonstração às arenas cenográficas completas.",
    items: [
      { year: "2024", badge: "I Feira • Estreia", color: "purple", src: "../assets/feira-2024/foto_011.jpg", desc: "Mesas e estações iniciais montadas na quadra escolar." },
      { year: "2025", badge: "II Feira • Consolidação", color: "cyan", src: "../assets/feira-2025/foto_056.jpg", desc: "Estrutura modular de estandes temáticos ocupando a quadra." },
      { year: "2026", badge: "III Feira • Expansão", color: "emerald", src: "../assets/feira-2026/camera-3/foto_064.jpg", desc: "Arena ampla com cenografia, identidade visual e grande fluxo." }
    ]
  },
  {
    id: "showcase",
    label: "2. Apresentação dos jogos",
    summary: "Dos protótipos com cartazes manuais aos estandes autorais de jogos completos.",
    items: [
      { year: "2024", badge: "I Feira • Protótipos", color: "purple", src: "../assets/feira-2024/foto_037.jpg", desc: "Protótipos jogáveis apoiados por painéis e cartazes iniciais." },
      { year: "2025", badge: "II Feira • Projetos autorais", color: "cyan", src: "../assets/feira-2025/foto_024.jpg", desc: "Estande temático do jogo Georush com identidade própria." },
      { year: "2026", badge: "III Feira • Jogos completos", color: "emerald", src: "../assets/feira-2026/camera-1/foto_017.jpg", desc: "Estande Missão EPI com arte gráfica profissional e jogo completo." }
    ]
  },
  {
    id: "explaining",
    label: "3. Estudantes explicando projetos",
    summary: "Evolução na postura, argumentação técnica e segurança ao apresentar.",
    items: [
      { year: "2024", badge: "I Feira • 2024", color: "purple", src: "../assets/feira-2024/foto_058.jpg", desc: "Estudante demonstrando o funcionamento do protótipo à gestão." },
      { year: "2025", badge: "II Feira • 2025", color: "cyan", src: "../assets/feira-2025/foto_015.jpg", desc: "Alunos concedendo entrevista e explicando seus jogos na cobertura." },
      { year: "2026", badge: "III Feira • 2026", color: "emerald", src: "../assets/feira-2026/camera-6/foto_020.jpg", desc: "Apresentação detalhada de mecânicas e interface ao visitante." }
    ]
  },
  {
    id: "playtest",
    label: "4. Visitantes experimentando",
    summary: "O público passa de espectador a jogador ativo em arenas de playtest.",
    items: [
      { year: "2024", badge: "I Feira • 2024", color: "purple", src: "../assets/feira-2024/foto_090.jpg", desc: "Primeiros testes presenciais realizados diretamente nos notebooks." },
      { year: "2025", badge: "II Feira • 2025", color: "cyan", src: "../assets/feira-2025/foto_006.jpg", desc: "Visitantes testando os jogos autorais dentro dos estandes." },
      { year: "2026", badge: "III Feira • 2026", color: "emerald", src: "../assets/feira-2026/camera-3/foto_198.jpg", desc: "Arenas de playtest equipadas com headsets e múltiplos jogadores." }
    ]
  },
  {
    id: "community",
    label: "5. Alunos e comunidade",
    summary: "Integração crescente entre estudantes, professores, crianças e famílias.",
    items: [
      { year: "2024", badge: "I Feira • 2024", color: "purple", src: "../assets/feira-2024/foto_105.jpg", desc: "Acompanhamento próximo entre docentes e primeira turma." },
      { year: "2025", badge: "II Feira • 2025", color: "cyan", src: "../assets/feira-2025/foto_010.jpg", desc: "Professores e crianças visitantes interagindo nos estandes." },
      { year: "2026", badge: "III Feira • 2026", color: "emerald", src: "../assets/feira-2026/camera-6/foto_033.jpg", desc: "Público infantil e comunidade escolar vivenciando a Feira." }
    ]
  }
];

// Vídeos oficiais da II Feira 2025 (mesmos IDs do portal principal)
const FEIRA_2025_VIDEOS = [
  { id: "UWUH_cInHh0", title: "Sequência 01 — Melhores Momentos", subtitle: "II Feira de Games (28/11/2025)" },
  { id: "Lne2-4hglsc", title: "Alunos & Stands de Jogos", subtitle: "Apresentação dos projetos ao vivo" },
  { id: "Pg29tLnzlhI", title: "Visão Geral do Evento", subtitle: "Público, torneios e exposição" },
  { id: "ujm0DsSeFAY", title: "Apresentação Musical 1", subtitle: "Trilha sonora e palco ao vivo" },
  { id: "OhdGqJfvE4U", title: "Apresentação Musical 2", subtitle: "Performance cultural dos alunos" }
];

// Registros da Tela 09 (16 fotos + 6 vídeos locais dos bastidores e montagem)
const EXTRA_PHOTOS = [
  { src: "../assets/registros-extras/foto_01.jpg", caption: "Palco e passagem de som com apresentação musical dos estudantes" },
  { src: "../assets/registros-extras/foto_02.jpg", caption: "Equipe celebrando dentro do estande cenográfico decorado" },
  { src: "../assets/registros-extras/foto_03.jpg", caption: "Montagem da estrutura superior e sinalização do estande Wood Energy" },
  { src: "../assets/registros-extras/foto_04.jpg", caption: "Ajuste fino da identidade visual do estande pelos próprios alunos" },
  { src: "../assets/registros-extras/foto_05.jpg", caption: "Quadra cheia com estudantes visitantes e comunidade circulando pela Feira" },
  { src: "../assets/registros-extras/foto_06.jpg", caption: "Mão na massa: construção da estrutura de madeira dos estandes" },
  { src: "../assets/registros-extras/foto_07.jpg", caption: "Fixação do painel de identidade visual do estande Cidade do Cobre" },
  { src: "../assets/registros-extras/foto_08.jpg", caption: "Acabamento da fachada temática antes da abertura ao público" },
  { src: "../assets/registros-extras/foto_09.jpg", caption: "Equipe finalizando a ambientação do estande Wood Energy Tycoon" },
  { src: "../assets/registros-extras/foto_10.jpg", caption: "Estudante preparando o revestimento cenográfico com grampeador" },
  { src: "../assets/registros-extras/foto_11.jpg", caption: "Organização e acabamento das lonas na montagem dos estandes" },
  { src: "../assets/registros-extras/foto_12.jpg", caption: "Protagonismo na prática: preparação de cada detalhe do espaço" },
  { src: "../assets/registros-extras/foto_13.jpg", caption: "Decoração de entrada ao lado do estande AgroLock" },
  { src: "../assets/registros-extras/foto_14.jpg", caption: "Coordenação entre equipes durante a montagem na quadra" },
  { src: "../assets/registros-extras/foto_15.jpg", caption: "Visão ampla dos bastidores de montagem de múltiplos estandes" },
  { src: "../assets/registros-extras/foto_16.jpg", caption: "Acabamento final da estrutura cenográfica pela equipe" }
];

const EXTRA_VIDEOS = [
  { src: "../assets/registros-extras/video_01.mp4", label: "Vídeo 01", title: "Registro em Vídeo 01 — Bastidores & Vivência", size: "11,3 MB" },
  { src: "../assets/registros-extras/video_02.mp4", label: "Vídeo 02", title: "Registro em Vídeo 02 — Montagem & Movimento", size: "14,0 MB" },
  { src: "../assets/registros-extras/video_03.mp4", label: "Vídeo 03", title: "Registro em Vídeo 03 — Clipe Rápido", size: "3,3 MB" },
  { src: "../assets/registros-extras/video_04.mp4", label: "Vídeo 04", title: "Registro em Vídeo 04 — Equipes em Ação", size: "7,3 MB" },
  { src: "../assets/registros-extras/video_05.mp4", label: "Vídeo 05", title: "Registro em Vídeo 05 — Energia da Feira", size: "11,4 MB" },
  { src: "../assets/registros-extras/video_06.mp4", label: "Vídeo 06", title: "Registro em Vídeo 06 — Momentos ao Vivo", size: "8,0 MB" }
];

let activeExtraVideoIndex = 0;

// Acervo Oficial Completo (1.210 fotografias reais do repositório — sem duplicadas)
const ARCHIVE_2024_NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 22, 23, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 57, 58, 60, 61, 62, 64, 65, 67, 68, 69, 70, 71, 72, 73, 74, 76, 77, 80, 81, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152];
const ARCHIVE_2024 = ARCHIVE_2024_NUMS.map((n, i) => ({
  src: `../assets/feira-2024/foto_${String(n).padStart(3, "0")}.jpg`,
  caption: `I Feira de Games 2024 — Registro #${i + 1} de 137`
}));

const ARCHIVE_2025_NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 31, 32, 34, 35, 37, 38, 41, 42, 43, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 78, 79, 80, 81, 83, 85, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 104, 105, 106, 107, 108, 109, 111, 116, 117, 122, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133];
const ARCHIVE_2025 = ARCHIVE_2025_NUMS.map((n, i) => ({
  src: `../assets/feira-2025/foto_${String(n).padStart(3, "0")}.jpg`,
  caption: `II Feira de Games 2025 — Registro #${i + 1} de 109`
}));

const FEIRA_2026_ALBUMS = [
  { slug: "geral", label: "Álbum Principal", count: 58, files: [1, 6, 8, 10, 16, 17, 20, 24, 26, 33, 35, 37, 40, 44, 45, 47, 52, 60, 63, 65, 70, 80, 92, 94, 103, 111, 113, 119, 120, 125, 127, 130, 133, 135, 138, 142, 144, 147, 150, 154, 155, 156, 158, 160, 161, 162, 164, 165, 166, 167, 168, 170, 173, 174, 175, 176, 182, 193] },
  { slug: "camera-1", label: "Câmera 1", count: 64, files: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64] },
  { slug: "camera-2", label: "Câmera 2", count: 51, files: [1, 2, 3, 4, 5, 7, 9, 10, 12, 13, 15, 16, 17, 18, 19, 21, 22, 24, 26, 29, 30, 32, 33, 35, 37, 39, 42, 44, 46, 47, 49, 51, 52, 54, 56, 57, 58, 60, 61, 62, 63, 64, 66, 67, 69, 71, 75, 76, 78, 81, 82] },
  { slug: "camera-3", label: "Câmera 3", count: 250, files: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 103, 104, 105, 106, 107, 108, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254] },
  { slug: "camera-4", label: "Câmera 4", count: 218, files: [1, 3, 4, 5, 6, 7, 8, 9, 10, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 28, 30, 31, 32, 33, 34, 35, 37, 38, 39, 40, 42, 43, 44, 46, 47, 48, 49, 51, 52, 53, 56, 58, 59, 60, 61, 62, 63, 66, 67, 68, 72, 76, 77, 78, 80, 84, 85, 86, 88, 89, 90, 91, 92, 94, 97, 98, 99, 100, 105, 107, 114, 122, 124, 126, 129, 130, 131, 132, 139, 142, 143, 144, 145, 146, 147, 148, 149, 151, 152, 153, 155, 159, 160, 161, 162, 163, 164, 165, 166, 167, 170, 172, 173, 174, 175, 176, 177, 179, 180, 183, 186, 187, 189, 190, 191, 194, 195, 198, 200, 201, 202, 203, 204, 205, 207, 208, 209, 210, 215, 218, 220, 223, 228, 229, 230, 231, 232, 233, 234, 235, 236, 238, 239, 240, 241, 245, 247, 251, 256, 257, 260, 262, 263, 265, 266, 270, 271, 272, 273, 274, 275, 277, 278, 279, 280, 281, 283, 285, 287, 288, 291, 292, 293, 294, 295, 296, 297, 298, 299, 302, 303, 304, 305, 306, 307, 310, 312, 313, 314, 315, 316, 317, 319, 320, 322, 324, 328, 329, 331, 333, 334, 335, 336, 337, 338, 339, 340, 341, 343, 345, 346, 348, 351, 353, 356, 359, 364] },
  { slug: "camera-5", label: "Câmera 5", count: 150, files: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 16, 19, 21, 22, 25, 26, 27, 28, 29, 30, 33, 37, 38, 40, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 66, 67, 68, 69, 70, 72, 73, 74, 75, 78, 79, 81, 82, 83, 84, 85, 86, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 119, 131, 135, 136, 140, 141, 143, 146, 150, 151, 155, 158, 159, 162, 163, 164, 165, 166, 167, 168, 169, 170, 172, 173, 174, 176, 181, 183, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207, 208, 209, 210, 211, 213, 214, 215, 216, 217] },
  { slug: "camera-6", label: "Câmera 6", count: 98, files: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 59, 60, 62, 63, 64, 65, 66, 67, 68, 71, 72, 73, 74, 83, 85, 86, 87, 88, 89, 90, 91, 92, 93, 97, 101, 103, 104, 105, 106, 107, 108, 109, 110, 111, 118, 120, 121, 123, 124, 125, 126, 127] },
  { slug: "camera-7", label: "Câmera 7", count: 75, files: [2, 4, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 80, 81] }
];

const ARCHIVE_2026 = FEIRA_2026_ALBUMS.flatMap(album =>
  album.files.map((n, i) => ({
    src: `../assets/feira-2026/${album.slug}/foto_${String(n).padStart(3, "0")}.jpg`,
    album: album.slug,
    caption: `I Feira de Multimídia 2026 • ${album.label} — Foto ${i + 1}`
  }))
);

// Estado global da apresentação
let currentSlide = 0;
const visitedSlides = new Set([0]);
let activeSceneIndex = 0;

// Estado do Lightbox
let lightboxItems = [];
let lightboxIndex = 0;

// Estado do Acervo Modal
let archiveYear = "2026";
let archiveAlbum2026 = "all";
let archiveList = [];
let archiveRendered = 0;
const ARCHIVE_BATCH = 35;

// Estado do Cronômetro de 18 minutos
let timerSeconds = 0;
let timerInterval = null;

// Inicialização
function initPresentation() {
  renderChapterDots();
  renderMenuChapters();
  renderSceneTabs();
  renderSceneComparison(0);
  setupCompViewSwitch();
  initExtraSlide();
  setupControls();
  setupKeyboard();
  setupTouchSwipe();
  setupModalBackdrops();

  // Ler hash inicial (#capitulo-01 .. #capitulo-10)
  const syncSlideFromHash = () => {
    const hashMatch = window.location.hash.match(/capitulo-0?(10|[1-9])/i);
    if (hashMatch) {
      goToSlide(parseInt(hashMatch[1], 10) - 1, true);
      return true;
    }
    return false;
  };

  if (!syncSlideFromHash()) {
    goToSlide(0, true);
  }

  window.addEventListener("hashchange", syncSlideFromHash);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPresentation);
} else {
  initPresentation();
}

// ======================================================
// NAVEGAÇÃO ENTRE CAPÍTULOS
// ======================================================
function goToSlide(index, skipHash = false) {
  const slides = document.querySelectorAll(".slide");
  const total = slides.length;
  if (index < 0 || index >= total) return;

  currentSlide = index;
  visitedSlides.add(index);

  // Pausar vídeo da Tela 09 ao navegar para outro capítulo
  if (index !== 8) {
    const extraVideo = document.getElementById("extra-main-video");
    if (extraVideo && !extraVideo.paused) extraVideo.pause();
  }

  slides.forEach((el, i) => {
    el.classList.remove("active", "slide-prev");
    if (i === index) {
      el.classList.add("active");
      el.scrollTop = 0;
    } else if (i < index) {
      el.classList.add("slide-prev");
    }
  });

  const chapter = CHAPTERS[index];

  // Atualizar topo e barra de progresso
  const titleEl = document.getElementById("header-chapter-title");
  if (titleEl) titleEl.textContent = chapter.headerTitle;

  const durationEl = document.getElementById("chapter-duration-badge");
  if (durationEl) durationEl.textContent = chapter.duration;

  const progressBar = document.getElementById("top-progress-bar");
  if (progressBar) progressBar.style.width = `${((index + 1) / total) * 100}%`;

  const counterEl = document.getElementById("slide-counter");
  if (counterEl) counterEl.textContent = `${chapter.num} / ${String(total).padStart(2, "0")}`;

  // Botões Anterior / Próximo
  const prevBtn = document.getElementById("prev-slide-btn");
  const nextBtn = document.getElementById("next-slide-btn");
  if (prevBtn) prevBtn.disabled = index === 0;
  if (nextBtn) nextBtn.disabled = index === total - 1;

  // Atualizar dots e menu
  updateChapterDots();
  updateMenuActiveState();
  updateNotesContent();

  // Atualizar hash silenciosamente
  if (!skipHash) {
    history.replaceState(null, "", `#capitulo-${chapter.num}`);
  }
}

function nextSlide() {
  if (currentSlide < CHAPTERS.length - 1) {
    goToSlide(currentSlide + 1);
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    goToSlide(currentSlide - 1);
  }
}

function renderChapterDots() {
  const container = document.getElementById("chapter-dots");
  if (!container) return;
  container.innerHTML = CHAPTERS.map((c, idx) => `
    <button
      type="button"
      class="chapter-dot ${idx === 0 ? "active" : ""}"
      data-dot="${idx}"
      title="${c.num} • ${c.shortTitle} (${c.duration})"
      aria-label="Ir para capítulo ${c.num}: ${c.shortTitle}"
    ></button>
  `).join("");

  container.querySelectorAll(".chapter-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      goToSlide(parseInt(dot.getAttribute("data-dot"), 10));
    });
  });
}

function updateChapterDots() {
  document.querySelectorAll(".chapter-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
    dot.classList.toggle("visited", idx !== currentSlide && visitedSlides.has(idx));
  });
}

// ======================================================
// TELA 05 — COMPARATIVO VISUAL (5 CENAS) + GRÁFICOS
// ======================================================
function renderSceneTabs() {
  const container = document.getElementById("scene-tabs");
  if (!container) return;

  container.innerHTML = COMPARISON_SCENES.map((scene, idx) => `
    <button
      type="button"
      data-scene="${idx}"
      class="scene-tab-btn px-3.5 py-2 rounded-xl text-xs font-bold border ${
        idx === activeSceneIndex
          ? "active border-cyan-400/60 text-white"
          : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white"
      }"
    >
      ${scene.label}
    </button>
  `).join("");

  container.querySelectorAll(".scene-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-scene"), 10);
      renderSceneComparison(idx);
    });
  });
}

function renderSceneComparison(index) {
  activeSceneIndex = index;
  const scene = COMPARISON_SCENES[index];
  const grid = document.getElementById("scene-comparison-grid");
  if (!scene || !grid) return;

  // Atualizar estado ativo das abas
  document.querySelectorAll(".scene-tab-btn").forEach((btn, idx) => {
    const isActive = idx === index;
    btn.className = `scene-tab-btn px-3.5 py-2 rounded-xl text-xs font-bold border ${
      isActive
        ? "active border-cyan-400/60 text-white"
        : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white"
    }`;
  });

  const badgeStyles = {
    purple: "bg-purple-950/90 border-purple-400/50 text-purple-200",
    cyan: "bg-cyan-950/90 border-cyan-400/50 text-cyan-200",
    emerald: "bg-emerald-950/90 border-emerald-400/50 text-emerald-200"
  };

  grid.innerHTML = scene.items.map((item, i) => `
    <div class="glass-card rounded-2xl overflow-hidden flex flex-col border border-slate-800">
      <div class="photo-tile rounded-none border-0 aspect-[16/10]" onclick="openSceneLightbox(${index}, ${i})">
        <img src="${item.src}" alt="${scene.label} — ${item.year}">
        <span class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full border backdrop-blur text-[11px] font-bold ${badgeStyles[item.color]}">
          ${item.badge}
        </span>
      </div>
      <div class="p-4 flex items-start justify-between gap-2">
        <div>
          <div class="text-xs font-mono font-bold text-slate-400">${item.year}</div>
          <p class="text-xs sm:text-sm text-slate-200 mt-0.5 leading-snug">${item.desc}</p>
        </div>
        <button type="button" onclick="openSceneLightbox(${index}, ${i})" class="shrink-0 p-1.5 rounded-lg bg-slate-800/80 hover:bg-cyan-600/30 text-slate-300 hover:text-cyan-200 transition-colors" title="Ampliar registro">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </button>
      </div>
    </div>
  `).join("");
}

function setupCompViewSwitch() {
  document.querySelectorAll(".comp-view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      switchCompView(btn.getAttribute("data-comp-view"));
    });
  });
}

function switchCompView(view) {
  const visualEl = document.getElementById("comp-view-visual");
  const dataEl = document.getElementById("comp-view-data");
  if (!visualEl || !dataEl) return;

  const isVisual = view === "visual";
  visualEl.classList.toggle("hidden", !isVisual);
  dataEl.classList.toggle("hidden", isVisual);

  document.querySelectorAll(".comp-view-btn").forEach(btn => {
    const active = btn.getAttribute("data-comp-view") === view;
    btn.className = active
      ? "comp-view-btn active px-3.5 py-2 rounded-lg text-xs font-bold transition-all bg-gradient-to-r from-cyan-600/80 to-indigo-600/80 text-white"
      : "comp-view-btn px-3.5 py-2 rounded-lg text-xs font-bold transition-all text-slate-400 hover:text-white";
  });

  // Animar barras do gráfico quando entrar na aba de dados
  if (!isVisual) {
    const bars = dataEl.querySelectorAll(".chart-bar-fill");
    bars.forEach(bar => {
      bar.style.width = "0%";
      requestAnimationFrame(() => {
        setTimeout(() => {
          bar.style.width = bar.getAttribute("data-target-width");
        }, 40);
      });
    });
  }
}

// ======================================================
// MENU DE CAPÍTULOS & NOTAS DO APRESENTADOR
// ======================================================
function renderMenuChapters() {
  const container = document.getElementById("menu-chapters-list");
  if (!container) return;

  container.innerHTML = CHAPTERS.map((c, idx) => `
    <button
      type="button"
      data-menu-slide="${idx}"
      onclick="selectChapterFromMenu(${idx})"
      class="menu-chapter-card text-left p-4 rounded-2xl bg-slate-900/85 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-400/50 transition-all flex items-start justify-between gap-3"
    >
      <div class="flex items-start gap-3">
        <span class="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 text-cyan-300 font-heading font-bold text-sm flex items-center justify-center shrink-0">
          ${c.num}
        </span>
        <div>
          <div class="font-heading font-bold text-sm text-white">${c.shortTitle}</div>
          <div class="text-xs text-slate-400 mt-0.5">${c.focus}</div>
        </div>
      </div>
      <span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950/90 text-cyan-300 border border-slate-800 shrink-0">
        ${c.duration}
      </span>
    </button>
  `).join("");
}

function updateMenuActiveState() {
  document.querySelectorAll(".menu-chapter-card").forEach((card, idx) => {
    const isCurrent = idx === currentSlide;
    card.classList.toggle("border-cyan-400", isCurrent);
    card.classList.toggle("bg-cyan-950/35", isCurrent);
  });
}

function openMenuModal() {
  const modal = document.getElementById("menu-modal");
  if (!modal) return;
  updateMenuActiveState();
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeMenuModal() {
  const modal = document.getElementById("menu-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function selectChapterFromMenu(idx) {
  closeMenuModal();
  goToSlide(idx);
}

function toggleNotes() {
  const panel = document.getElementById("presenter-notes-panel");
  const btn = document.getElementById("notes-toggle-btn");
  if (!panel) return;
  const willShow = panel.classList.contains("hidden");
  panel.classList.toggle("hidden", !willShow);
  if (btn) {
    btn.classList.toggle("border-purple-400", willShow);
    btn.classList.toggle("bg-purple-950/60", willShow);
    btn.classList.toggle("text-white", willShow);
  }
  updateNotesContent();
}

function updateNotesContent() {
  const body = document.getElementById("notes-body");
  const dur = document.getElementById("notes-duration");
  const chapter = CHAPTERS[currentSlide];
  if (body) body.textContent = chapter.notes;
  if (dur) dur.textContent = `Capítulo ${chapter.num} • ${chapter.duration}`;
}

// ======================================================
// ACERVO COMPLETO DAS 3 EDIÇÕES (1.210 FOTOS)
// ======================================================
function openArchiveModal(year = "2026") {
  const modal = document.getElementById("archive-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  selectArchiveYear(year);
}

function closeArchiveModal() {
  const modal = document.getElementById("archive-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function selectArchiveYear(year) {
  archiveYear = year;
  archiveAlbum2026 = "all";

  document.querySelectorAll(".archive-year-btn").forEach(btn => {
    const active = btn.getAttribute("data-archive-year") === year;
    btn.className = active
      ? "archive-year-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow transition-all"
      : "archive-year-btn px-3 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition-all";
  });

  const subfilters = document.getElementById("archive-subfilters");
  if (year === "2026" && subfilters) {
    subfilters.classList.remove("hidden");
    const items = [{ slug: "all", label: "Todas", count: ARCHIVE_2026.length }, ...FEIRA_2026_ALBUMS];
    subfilters.innerHTML = items.map(it => `
      <button
        type="button"
        data-sub-album="${it.slug}"
        onclick="selectArchive2026Album('${it.slug}')"
        class="sub-album-btn px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all ${
          it.slug === "all"
            ? "bg-purple-600 text-white border-purple-400"
            : "bg-slate-900 text-slate-300 border-slate-800 hover:border-purple-500/40"
        }"
      >
        ${it.label} <span class="opacity-75 font-mono">(${it.count})</span>
      </button>
    `).join("");
  } else if (subfilters) {
    subfilters.classList.add("hidden");
  }

  refreshArchiveList();
}

function selectArchive2026Album(slug) {
  archiveAlbum2026 = slug;
  document.querySelectorAll(".sub-album-btn").forEach(btn => {
    const active = btn.getAttribute("data-sub-album") === slug;
    btn.className = `sub-album-btn px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all ${
      active
        ? "bg-purple-600 text-white border-purple-400"
        : "bg-slate-900 text-slate-300 border-slate-800 hover:border-purple-500/40"
    }`;
  });
  refreshArchiveList();
}

function refreshArchiveList() {
  if (archiveYear === "2024") {
    archiveList = ARCHIVE_2024;
  } else if (archiveYear === "2025") {
    archiveList = ARCHIVE_2025;
  } else {
    archiveList = archiveAlbum2026 === "all"
      ? ARCHIVE_2026
      : ARCHIVE_2026.filter(p => p.album === archiveAlbum2026);
  }

  archiveRendered = 0;
  const grid = document.getElementById("archive-grid");
  const scrollBody = document.getElementById("archive-scroll-body");
  if (grid) grid.innerHTML = "";
  if (scrollBody) scrollBody.scrollTop = 0;

  renderMoreArchivePhotos();
}

function renderMoreArchivePhotos() {
  const grid = document.getElementById("archive-grid");
  const counter = document.getElementById("archive-counter");
  const wrap = document.getElementById("archive-load-more-wrap");
  const btn = document.getElementById("archive-load-more-btn");
  if (!grid) return;

  const start = archiveRendered;
  const end = Math.min(start + ARCHIVE_BATCH, archiveList.length);
  const slice = archiveList.slice(start, end);

  const html = slice.map((item, offset) => {
    const idx = start + offset;
    return `
      <div class="photo-tile aspect-[4/3]" onclick="openArchiveLightbox(${idx})">
        <img src="${item.src}" alt="${item.caption}" loading="lazy">
      </div>
    `;
  }).join("");

  grid.insertAdjacentHTML("beforeend", html);
  archiveRendered = end;

  if (counter) {
    counter.textContent = `Edição ${archiveYear} • Exibindo ${archiveRendered} de ${archiveList.length} fotografias originais`;
  }

  const remaining = archiveList.length - archiveRendered;
  if (wrap) {
    wrap.classList.toggle("hidden", remaining <= 0);
  }
  if (btn && remaining > 0) {
    btn.textContent = `Carregar mais ${Math.min(ARCHIVE_BATCH, remaining)} fotos (${remaining} restantes)`;
  }
}

// ======================================================
// MODAL DE VÍDEOS 2025 & MODAL DE INDICADORES
// ======================================================
function openVideos2025Modal() {
  const modal = document.getElementById("videos-modal");
  const list = document.getElementById("videos-list");
  if (!modal || !list) return;

  list.innerHTML = FEIRA_2025_VIDEOS.map((v, i) => `
    <button
      type="button"
      data-vid="${v.id}"
      onclick="playFeiraVideo('${v.id}')"
      class="video-pick-btn text-left p-3 rounded-xl border transition-all ${
        i === 0
          ? "bg-cyan-950/50 border-cyan-400/60 text-white"
          : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600"
      }"
    >
      <div class="text-xs font-bold truncate">${v.title}</div>
      <div class="text-[11px] text-slate-400 truncate mt-0.5">${v.subtitle}</div>
    </button>
  `).join("");

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  playFeiraVideo(FEIRA_2025_VIDEOS[0].id);
}

function playFeiraVideo(videoId) {
  const box = document.getElementById("videos-player-box");
  if (box) {
    box.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${videoId}?rel=0"
        title="Cobertura II Feira de Games 2025"
        class="w-full h-full"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    `;
  }

  document.querySelectorAll(".video-pick-btn").forEach(btn => {
    const active = btn.getAttribute("data-vid") === videoId;
    btn.className = `video-pick-btn text-left p-3 rounded-xl border transition-all ${
      active
        ? "bg-cyan-950/50 border-cyan-400/60 text-white"
        : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600"
    }`;
  });
}

function closeVideosModal() {
  const modal = document.getElementById("videos-modal");
  const box = document.getElementById("videos-player-box");
  if (box) box.innerHTML = "";
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function openMetricsModal() {
  const modal = document.getElementById("metrics-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeMetricsModal() {
  const modal = document.getElementById("metrics-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// ======================================================
// LIGHTBOX UNIFICADO
// ======================================================
function openCuratedLightbox(groupKey, index) {
  const items = CURATED_GALLERIES[groupKey];
  if (!items || !items.length) return;
  openLightboxWith(items, index);
}

function openSceneLightbox(sceneIdx, itemIdx) {
  const scene = COMPARISON_SCENES[sceneIdx];
  if (!scene) return;
  const items = scene.items.map(it => ({
    src: it.src,
    caption: `${scene.label} • ${it.year} (${it.badge}) — ${it.desc}`
  }));
  openLightboxWith(items, itemIdx);
}

function openArchiveLightbox(index) {
  if (!archiveList.length) return;
  openLightboxWith(archiveList, index);
}

function openLightboxWith(items, index) {
  lightboxItems = items;
  lightboxIndex = Math.max(0, Math.min(index, items.length - 1));
  updateLightboxView();

  const modal = document.getElementById("lightbox-modal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }
}

function updateLightboxView() {
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const counter = document.getElementById("lightbox-counter");
  const current = lightboxItems[lightboxIndex];
  if (!current || !img) return;

  img.src = current.src;
  img.alt = current.caption || "";
  if (caption) caption.textContent = current.caption || "";
  if (counter) counter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
}

function nextLightbox() {
  if (!lightboxItems.length) return;
  lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
  updateLightboxView();
}

function prevLightbox() {
  if (!lightboxItems.length) return;
  lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
  updateLightboxView();
}

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// ======================================================
// CONTROLES, CRONÔMETRO, TELA CHEIA & TECLADO
// ======================================================
function setupControls() {
  const prevBtn = document.getElementById("prev-slide-btn");
  const nextBtn = document.getElementById("next-slide-btn");
  if (prevBtn) prevBtn.addEventListener("click", prevSlide);
  if (nextBtn) nextBtn.addEventListener("click", nextSlide);

  const menuBtn = document.getElementById("menu-toggle-btn");
  if (menuBtn) menuBtn.addEventListener("click", openMenuModal);

  const notesBtn = document.getElementById("notes-toggle-btn");
  if (notesBtn) notesBtn.addEventListener("click", toggleNotes);

  const archiveBtn = document.getElementById("open-archive-btn");
  if (archiveBtn) archiveBtn.addEventListener("click", () => openArchiveModal("2026"));

  const loadMoreBtn = document.getElementById("archive-load-more-btn");
  if (loadMoreBtn) loadMoreBtn.addEventListener("click", renderMoreArchivePhotos);

  document.querySelectorAll(".archive-year-btn").forEach(btn => {
    btn.addEventListener("click", () => selectArchiveYear(btn.getAttribute("data-archive-year")));
  });

  // Tela cheia
  const fsBtn = document.getElementById("fullscreen-btn");
  if (fsBtn) fsBtn.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", syncFullscreenIcons);

  // Cronômetro 18 minutos
  const timerToggle = document.getElementById("timer-toggle-btn");
  const timerReset = document.getElementById("timer-reset-btn");
  if (timerToggle) timerToggle.addEventListener("click", toggleTimer);
  if (timerReset) timerReset.addEventListener("click", resetTimer);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

function syncFullscreenIcons() {
  const isFs = Boolean(document.fullscreenElement);
  document.getElementById("fs-enter-icon")?.classList.toggle("hidden", isFs);
  document.getElementById("fs-exit-icon")?.classList.toggle("hidden", !isFs);
}

function toggleTimer() {
  const playIcon = document.getElementById("timer-icon-play");
  const pauseIcon = document.getElementById("timer-icon-pause");

  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    playIcon?.classList.remove("hidden");
    pauseIcon?.classList.add("hidden");
  } else {
    timerInterval = setInterval(() => {
      timerSeconds += 1;
      renderTimer();
    }, 1000);
    playIcon?.classList.add("hidden");
    pauseIcon?.classList.remove("hidden");
  }
}

function resetTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    document.getElementById("timer-icon-play")?.classList.remove("hidden");
    document.getElementById("timer-icon-pause")?.classList.add("hidden");
  }
  timerSeconds = 0;
  renderTimer();
}

function renderTimer() {
  const display = document.getElementById("meeting-timer-display");
  if (!display) return;
  const mins = Math.floor(timerSeconds / 60);
  const secs = timerSeconds % 60;
  display.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  // Destaque sutil em âmbar caso ultrapasse 18 minutos
  display.classList.toggle("text-amber-300", timerSeconds > 18 * 60);
}

function isAnyModalOpen() {
  return ["lightbox-modal", "archive-modal", "menu-modal", "videos-modal", "metrics-modal"].some(id => {
    const el = document.getElementById(id);
    return el && !el.classList.contains("hidden");
  });
}

function setupKeyboard() {
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const lightboxOpen = !document.getElementById("lightbox-modal")?.classList.contains("hidden");

    if (e.key === "Escape") {
      if (lightboxOpen) {
        closeLightbox();
        return;
      }
      closeMenuModal();
      closeArchiveModal();
      closeVideosModal();
      closeMetricsModal();
      return;
    }

    if (lightboxOpen) {
      if (e.key === "ArrowRight") { e.preventDefault(); nextLightbox(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prevLightbox(); }
      return;
    }

    if (isAnyModalOpen()) return;

    if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && tag !== "VIDEO")) {
      e.preventDefault();
      nextSlide();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "Home") {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToSlide(CHAPTERS.length - 1);
    } else if (e.key >= "1" && e.key <= "9") {
      goToSlide(parseInt(e.key, 10) - 1);
    } else if (e.key === "0") {
      goToSlide(9);
    } else if (e.key.toLowerCase() === "f") {
      toggleFullscreen();
    } else if (e.key.toLowerCase() === "m") {
      openMenuModal();
    } else if (e.key.toLowerCase() === "n") {
      toggleNotes();
    } else if (e.key.toLowerCase() === "g") {
      openArchiveModal("2026");
    }
  });
}

function setupTouchSwipe() {
  const stage = document.getElementById("slide-stage");
  if (!stage) return;
  let startX = 0;
  let startY = 0;

  stage.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  stage.addEventListener("touchend", (e) => {
    if (isAnyModalOpen()) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });
}

function setupModalBackdrops() {
  const map = [
    ["menu-modal", closeMenuModal],
    ["archive-modal", closeArchiveModal],
    ["videos-modal", closeVideosModal],
    ["metrics-modal", closeMetricsModal],
    ["lightbox-modal", closeLightbox]
  ];
  map.forEach(([id, fn]) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", (e) => {
        if (e.target === el) fn();
      });
    }
  });
}

// ======================================================
// TELA 09 — BASTIDORES, MONTAGEM & VÍDEOS LOCAIS
// ======================================================
function initExtraSlide() {
  renderExtraPhotos();
  renderExtraVideos();
  setupExtraViewSwitch();
}

function renderExtraPhotos() {
  const grid = document.getElementById("extra-photos-grid");
  if (!grid) return;

  grid.innerHTML = EXTRA_PHOTOS.map((item, idx) => `
    <div class="photo-tile aspect-[4/3]" onclick="openExtraLightbox(${idx})" title="${item.caption}">
      <img src="${item.src}" alt="${item.caption}" loading="lazy">
      <span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-slate-950/75 text-[10px] font-mono font-bold text-slate-200 border border-slate-700/60">
        ${String(idx + 1).padStart(2, "0")}
      </span>
    </div>
  `).join("");
}

function renderExtraVideos() {
  const list = document.getElementById("extra-videos-playlist");
  if (!list) return;

  list.innerHTML = EXTRA_VIDEOS.map((v, idx) => `
    <button
      type="button"
      data-extra-vid="${idx}"
      onclick="selectExtraVideo(${idx}, true)"
      class="extra-vid-btn text-left p-2.5 rounded-xl border transition-all flex items-center gap-2 ${
        idx === activeExtraVideoIndex
          ? "bg-amber-500/20 border-amber-400/60 text-white"
          : "bg-slate-900/85 border-slate-800 text-slate-300 hover:border-amber-500/40 hover:text-white"
      }"
    >
      <span class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
        idx === activeExtraVideoIndex ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-amber-300"
      }">
        <svg class="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <div class="min-w-0">
        <div class="text-xs font-bold truncate">${v.label}</div>
        <div class="text-[10px] font-mono text-slate-400">${v.size}</div>
      </div>
    </button>
  `).join("");
}

function selectExtraVideo(index, shouldPlay = false) {
  const item = EXTRA_VIDEOS[index];
  const videoEl = document.getElementById("extra-main-video");
  if (!item || !videoEl) return;

  activeExtraVideoIndex = index;
  videoEl.src = item.src;
  videoEl.load();
  if (shouldPlay) {
    videoEl.play().catch(() => {});
  }

  const badge = document.getElementById("extra-video-badge");
  const title = document.getElementById("extra-video-title");
  const size = document.getElementById("extra-video-size");
  if (badge) badge.textContent = `Vídeo ${String(index + 1).padStart(2, "0")} / 0${EXTRA_VIDEOS.length}`;
  if (title) title.textContent = item.title;
  if (size) size.textContent = `MP4 • ${item.size}`;

  renderExtraVideos();
}

function setupExtraViewSwitch() {
  document.querySelectorAll(".extra-view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-extra-view");
      switchExtraView(view);
    });
  });
}

function switchExtraView(view) {
  const videosPanel = document.getElementById("extra-videos-panel");
  const photosPanel = document.getElementById("extra-photos-panel");
  const photosGrid = document.getElementById("extra-photos-grid");
  if (!videosPanel || !photosPanel) return;

  document.querySelectorAll(".extra-view-btn").forEach(btn => {
    const active = btn.getAttribute("data-extra-view") === view;
    btn.className = active
      ? "extra-view-btn px-3.5 py-2 rounded-lg text-xs font-bold transition-all bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950"
      : "extra-view-btn px-3.5 py-2 rounded-lg text-xs font-bold transition-all text-slate-300 hover:text-white";
  });

  if (view === "videos") {
    videosPanel.classList.remove("hidden", "lg:col-span-5");
    videosPanel.classList.add("lg:col-span-12", "max-w-4xl", "mx-auto", "w-full");
    photosPanel.classList.add("hidden");
  } else if (view === "photos") {
    const videoEl = document.getElementById("extra-main-video");
    if (videoEl && !videoEl.paused) videoEl.pause();
    videosPanel.classList.add("hidden");
    photosPanel.classList.remove("hidden", "lg:col-span-7");
    photosPanel.classList.add("lg:col-span-12");
    if (photosGrid) photosGrid.className = "grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-6 gap-3";
  } else {
    videosPanel.classList.remove("hidden", "lg:col-span-12", "max-w-4xl", "mx-auto", "w-full");
    videosPanel.classList.add("lg:col-span-5");
    photosPanel.classList.remove("hidden", "lg:col-span-12");
    photosPanel.classList.add("lg:col-span-7");
    if (photosGrid) photosGrid.className = "grid grid-cols-2 sm:grid-cols-4 gap-2.5";
  }
}

function openExtraLightbox(index) {
  openLightboxWith(EXTRA_PHOTOS, index);
}

// Copiar link da apresentação (Tela 10)
function copyPresentationLink() {
  const url = "https://rafascalfi.github.io/tecnico-multimidia/apresentacao-feira/";
  const label = document.getElementById("copy-link-label");

  const markCopied = () => {
    if (!label) return;
    label.textContent = "Link copiado!";
    setTimeout(() => {
      label.textContent = "Copiar link";
    }, 2400);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(markCopied).catch(() => fallbackCopy(url, markCopied));
  } else {
    fallbackCopy(url, markCopied);
  }
}

function fallbackCopy(text, onDone) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (_) {}
  document.body.removeChild(ta);
  if (onDone) onDone();
}

// Exposição global para handlers inline
window.goToSlide = goToSlide;
window.openMenuModal = openMenuModal;
window.closeMenuModal = closeMenuModal;
window.selectChapterFromMenu = selectChapterFromMenu;
window.toggleNotes = toggleNotes;
window.openArchiveModal = openArchiveModal;
window.closeArchiveModal = closeArchiveModal;
window.selectArchive2026Album = selectArchive2026Album;
window.openVideos2025Modal = openVideos2025Modal;
window.closeVideosModal = closeVideosModal;
window.playFeiraVideo = playFeiraVideo;
window.openMetricsModal = openMetricsModal;
window.closeMetricsModal = closeMetricsModal;
window.openCuratedLightbox = openCuratedLightbox;
window.openSceneLightbox = openSceneLightbox;
window.openArchiveLightbox = openArchiveLightbox;
window.openExtraLightbox = openExtraLightbox;
window.selectExtraVideo = selectExtraVideo;
window.copyPresentationLink = copyPresentationLink;
window.nextLightbox = nextLightbox;
window.prevLightbox = prevLightbox;
window.closeLightbox = closeLightbox;
window.switchCompView = switchCompView;
