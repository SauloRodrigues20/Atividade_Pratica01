# Atividade Prática 01 — React Native com Expo

Projeto mobile desenvolvido com **React Native** e **Expo**, utilizando navegação gaveta (drawer), navegação por abas (tabs) e modais com diferentes tipos de animação.

## 📋 Estrutura do Projeto

```
├── App.js
├── app.json
├── babel.config.js
├── package.json
├── assets/
└── src/
    ├── navigation/
    │   ├── AppNavigator.js          # Navegação principal (gaveta)
    │   ├── DrawerModalNavigator.js  # Gaveta da seção de modais
    │   ├── DrawerScrollNavigator.js # Gaveta da seção de listas
    │   ├── ModalTabsNavigator.js    # Abas: Modal Slide, Fade, None
    │   └── ScrollTabsNavigator.js  # Abas: ScrollView, FlatList, SectionList
    ├── screens/
    │   ├── HomeScreen.js            # Tela inicial de boas-vindas
    │   ├── modals/
    │   │   ├── ModalSlideScreen.js  # Modal com animação slide
    │   │   ├── ModalFadeScreen.js   # Modal com animação fade
    │   │   └── ModalNoneScreen.js   # Modal sem animação
    │   └── scroll/
    │       ├── ScrollViewScreen.js  # Demonstração do ScrollView
    │       ├── FlatListScreen.js    # Demonstração do FlatList
    │       └── SectionListScreen.js # Demonstração do SectionList
    ├── components/
    │   ├── Header.js                # Cabeçalho reutilizável
    │   ├── CustomButton.js          # Botão customizado
    │   └── ScreenContainer.js      # Container de tela
    ├── styles/
    │   ├── theme.js                 # Cores, fontes e espaçamentos
    │   ├── globalStyles.js          # Estilos globais
    │   ├── homeStyles.js            # Estilos da tela inicial
    │   ├── modalStyles.js           # Estilos das telas de modal
    │   └── scrollStyles.js         # Estilos das telas de lista
    └── utils/
        └── data.js                  # Dados auxiliares para as listas
```

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Iniciar o projeto
npx expo start
```

## 📱 Telas do Aplicativo

1. **Tela Inicial** — Mensagem de boas-vindas com instruções de navegação
2. **Modal Slide** — Modal com animação deslizante (slide)
3. **Modal Fade** — Modal com transição de opacidade (fade)
4. **Modal None** — Modal sem animação
5. **ScrollView** — Área rolável com renderização completa
6. **FlatList** — Lista otimizada com renderização virtual
7. **SectionList** — Lista com seções e cabeçalhos

## 🧭 Navegação

- **Gaveta principal** → Início / Modais / Listas
- **Abas de Modais** → Modal Slide | Modal Fade | Modal None
- **Abas de Listas** → ScrollView | FlatList | SectionList