# Guide d'utilisation de Remify

## Installation et Test

1. **Ouvrir l'extension en mode développement** :
   - Appuyez sur `F5` ou allez dans `Run and Debug` et cliquez sur `Run Extension`
   - Une nouvelle fenêtre VS Code s'ouvrira avec l'extension chargée

2. **Tester l'extension** :
   - Ouvrez un fichier CSS, SCSS, LESS ou HTML
   - Tapez une valeur en pixels (ex: `16px`)
   - Vous devriez voir apparaître une suggestion de conversion en rem

## Fonctionnalités

### 1. Suggestions automatiques
- Tapez `16px` → Suggestion : "Convert to 1rem"
- Tapez `24px` → Suggestion : "Convert to 1.5rem"
- Tapez `8px` → Suggestion : "Convert to 0.5rem"

### 2. Survol (Hover)
- Survolez une valeur px existante pour voir sa conversion en rem

### 3. Configuration
- Ouvrez les paramètres VS Code (`Ctrl+,`)
- Recherchez "Remify"
- Modifiez :
  - `remify.basePixelSize` : Taille de base (défaut: 16px)
  - `remify.precision` : Nombre de décimales (défaut: 3)
  - `remify.enabled` : Activer/désactiver l'extension

### 4. Commandes
- `Ctrl+Shift+P` → "Remify: Toggle On/Off"
- `Ctrl+Shift+P` → "Remify: Set Base Pixel Size"

## Types de fichiers supportés

✅ CSS (.css)
✅ SCSS (.scss)
✅ SASS (.sass)
✅ LESS (.less)
✅ Stylus (.styl)
✅ HTML avec styles inline
✅ Vue.js (.vue)
✅ Svelte (.svelte)
✅ JSX/TSX (.jsx, .tsx)

## Exemples de test

Utilisez les fichiers créés dans ce projet :
- `test-styles.css` : CSS basique
- `test-styles.scss` : SCSS avec variables et nesting
- `test-styles.html` : HTML avec styles inline

## Debugging

Si l'extension ne fonctionne pas :

1. Vérifiez la console de développement :
   - `Help` → `Toggle Developer Tools`
   - Onglet `Console`

2. Vérifiez que l'extension est activée :
   - Les langages CSS/SCSS/LESS doivent déclencher l'activation

3. Testez les paramètres :
   - Assurez-vous que `remify.enabled` est à `true`

## Publication

Pour publier l'extension :

```bash
npm install -g vsce
vsce package
vsce publish
```

## Structure du projet

```
src/
├── extension.ts              # Point d'entrée principal
├── providers/
│   └── completionProvider.ts # Logique de completion et hover
├── utils/
│   └── converter.ts          # Utilitaires de conversion
└── test/
    ├── extension.test.ts     # Tests d'extension
    └── converter.test.ts     # Tests de conversion
```
