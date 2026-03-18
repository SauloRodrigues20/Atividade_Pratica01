import theme from '../styles/theme';

// Dados para FlatList
export const flatListData = [
  { id: '1', title: 'React Native', subtitle: 'Framework para apps mobile', icon: '📱', color: theme.colors.primary },
  { id: '2', title: 'Expo', subtitle: 'Plataforma de desenvolvimento', icon: '🚀', color: theme.colors.secondary },
  { id: '3', title: 'JavaScript', subtitle: 'Linguagem de programação', icon: '💛', color: theme.colors.accent },
  { id: '4', title: 'TypeScript', subtitle: 'JavaScript tipado', icon: '🔷', color: theme.colors.info },
  { id: '5', title: 'React Navigation', subtitle: 'Navegação entre telas', icon: '🧭', color: theme.colors.modalSlide },
  { id: '6', title: 'Redux', subtitle: 'Gerenciamento de estado', icon: '🔄', color: theme.colors.danger },
  { id: '7', title: 'Axios', subtitle: 'Cliente HTTP', icon: '🌐', color: theme.colors.flatList },
  { id: '8', title: 'AsyncStorage', subtitle: 'Armazenamento local', icon: '💾', color: theme.colors.sectionList },
  { id: '9', title: 'Reanimated', subtitle: 'Animações avançadas', icon: '✨', color: theme.colors.modalFade },
  { id: '10', title: 'Gesture Handler', subtitle: 'Gestos e toques', icon: '👆', color: theme.colors.modalNone },
];

// Dados para SectionList
export const sectionListData = [
  {
    title: 'Navegação',
    data: [
      { id: 's1', title: 'Stack Navigator', subtitle: 'Navegação em pilha', icon: '📚' },
      { id: 's2', title: 'Tab Navigator', subtitle: 'Navegação por abas', icon: '📑' },
      { id: 's3', title: 'Drawer Navigator', subtitle: 'Navegação gaveta', icon: '☰' },
    ],
  },
  {
    title: 'Componentes de Lista',
    data: [
      { id: 's4', title: 'FlatList', subtitle: 'Lista otimizada de itens', icon: '📋' },
      { id: 's5', title: 'SectionList', subtitle: 'Lista com seções', icon: '🗂️' },
      { id: 's6', title: 'ScrollView', subtitle: 'Área rolável genérica', icon: '📜' },
    ],
  },
  {
    title: 'Modais',
    data: [
      { id: 's7', title: 'Modal Slide', subtitle: 'Animação deslizante', icon: '⬆️' },
      { id: 's8', title: 'Modal Fade', subtitle: 'Animação com fade', icon: '🌫️' },
      { id: 's9', title: 'Modal None', subtitle: 'Sem animação', icon: '⬜' },
    ],
  },
];

// Dados para ScrollView
export const scrollViewData = [
  {
    id: 'sv1',
    title: 'O que é ScrollView?',
    text: 'O componente ScrollView do React Native renderiza todos os filhos de uma vez na memória, tornando-o ideal para listas pequenas e conteúdo fixo que precisa de rolagem.',
    color: theme.colors.scrollView,
  },
  {
    id: 'sv2',
    title: 'Quando usar ScrollView?',
    text: 'Use ScrollView quando tiver um número limitado de elementos que precisam ser exibidos em uma área rolável. Para listas longas ou dinâmicas, prefira FlatList por questões de desempenho.',
    color: theme.colors.primary,
  },
  {
    id: 'sv3',
    title: 'Propriedades importantes',
    text: 'horizontal, showsVerticalScrollIndicator, contentContainerStyle, onScroll, refreshControl e keyboardShouldPersistTaps são algumas das propriedades mais utilizadas.',
    color: theme.colors.secondary,
  },
  {
    id: 'sv4',
    title: 'Diferença para FlatList',
    text: 'Diferentemente da FlatList, o ScrollView não virtualiza os elementos. Isso significa que todos os filhos são renderizados e mantidos em memória, o que pode afetar o desempenho em listas longas.',
    color: theme.colors.modalSlide,
  },
  {
    id: 'sv5',
    title: 'ScrollView Horizontal',
    text: 'Com a propriedade horizontal={true}, o ScrollView permite rolagem na direção horizontal, muito utilizado em carrosséis de imagens e listas de categorias.',
    color: theme.colors.danger,
  },
  {
    id: 'sv6',
    title: 'Boas práticas',
    text: 'Sempre defina um tamanho fixo para o container pai ou use flex: 1. Evite colocar um FlatList dentro de um ScrollView sem altura definida, pois isso pode causar comportamentos inesperados.',
    color: theme.colors.flatList,
  },
];
