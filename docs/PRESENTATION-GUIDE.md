# Guide de présentation — livresgourmands.net

## Présentation HTML interactive

1. Ouvrir le fichier dans un navigateur :
   - `docs/presentation.html` (double-clic ou glisser-déposer dans Chrome, Edge ou Firefox)
2. **Plein écran** : appuyer sur **F11** (Windows) pour le mode présentateur ; **F11** à nouveau pour quitter.
3. **Navigation** :
   - Flèches **←** **→** (ou Haut/Bas, Page Up/Down)
   - **Home** / **End** : première / dernière diapositive
4. Barre de progression en bas ; compteur « n / 13 » en bas à gauche.

## Présentation Marp (PDF / PPTX)

Fichier source : `docs/presentation-livresgourmands.md`

### Prérequis

- [VS Code](https://code.visualstudio.com/) avec l’extension **Marp for VS Code**,  
  **ou** CLI [Marp](https://github.com/marp-team/marp-cli) : `npm install -g @marp-team/marp-cli`

### Export PDF (extension VS Code)

1. Ouvrir `presentation-livresgourmands.md` dans VS Code.
2. Icône Marp dans la barre latérale → **Export Slide Deck** → **PDF**.
3. Enregistrer le PDF (ex. `docs/livresgourmands-presentation.pdf`).

### Export PDF (ligne de commande)

```bash
marp docs/presentation-livresgourmands.md --pdf -o docs/livresgourmands-presentation.pdf
```

### Export PowerPoint (PPTX)

```bash
marp docs/presentation-livresgourmands.md --pptx -o docs/livresgourmands-presentation.pptx
```

Les couleurs du thème Marp (#5C4033, #F7F3EE) sont définies dans l’en-tête YAML du fichier Markdown.

## Fichiers

| Fichier | Usage |
|---------|--------|
| `presentation.html` | Diaporama interactif en classe |
| `presentation-livresgourmands.md` | Source Marp pour PDF/PPTX |
| `PRESENTATION-GUIDE.md` | Ce guide |
