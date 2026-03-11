# Plan MVP - Extension Raycast Image Browser

## Objectif Global
Créer une extension Raycast pour la navigation ultra-rapide d'images avec recherche fuzzy avancée et opérations clipboard instantanées.

## Approche Itérative
Développement par phases, chaque phase est testée et validée avant de passer à la suivante.

---

## Phase 0 : Setup & Scaffolding ✓ DONE
**Objectif** : Avoir une extension Raycast fonctionnelle qui s'exécute

### Tâches
- [x] Initialiser la structure du projet Raycast
- [x] Configuration package.json, tsconfig.json
- [x] Créer la commande de base dans Raycast
- [x] Configuration des dépendances

### Critère de validation
- L'extension apparaît dans Raycast
- L'extension se lance sans erreur
- La fenêtre de l'extension s'affiche

---

## Phase 1 : Liste basique d'images ✓ DONE
**Objectif** : Voir des images d'un dossier fixe

### Tâches
- [x] Lire les fichiers d'un dossier hardcodé (ex: `~/Pictures`)
- [x] Filtrer uniquement les images (.jpg, .jpeg, .png, .gif, .webp)
- [x] Afficher la liste avec le nom du fichier
- [x] Afficher l'image en preview (thumbnail Raycast natif)

### Critère de validation
- On voit la liste des images du dossier
- On peut naviguer au clavier
- Les previews s'affichent correctement

---

## Phase 2 : Recherche simple + Clipboard
**Objectif** : Recherche et copie rapide

### Tâches
- [ ] Ajouter la barre de recherche native Raycast
- [ ] Filtrage string-based simple (`.filter()` sur le nom)
- [ ] Action "Copy to Clipboard" (copier le fichier image)
- [ ] Gestion des erreurs de copie

### Critère de validation
- Taper du texte filtre les images en temps réel
- Enter copie l'image dans le clipboard
- Notification de succès après copie

---

## Phase 3 : Configuration du dossier
**Objectif** : Dossier paramétrable

### Tâches
- [ ] Ajouter les Preferences Raycast pour le chemin du dossier
- [ ] Validation du chemin + message d'erreur si invalide
- [ ] Valeur par défaut sensible (~/Pictures)
- [ ] Expansion du tilde (~) dans les chemins

### Critère de validation
- Changer le dossier dans les settings fonctionne
- Message clair si le dossier n'existe pas
- Support des chemins relatifs et absolus

---

## Phase 4 : Fuzzy Search TypeScript
**Objectif** : Matching intelligent sans Rust

### Tâches
- [ ] Implémenter un fuzzy matcher simple en TypeScript
- [ ] Algorithme basique : score basé sur position des caractères
- [ ] Remplacer le filter simple par le fuzzy match
- [ ] Tri des résultats par score de pertinence

### Critère de validation
- "img01" trouve "my_image_2024_01.png"
- Les résultats sont triés par pertinence
- Recherche réactive et rapide

---

## Phase 5 (Optionnel) : Optimisations
**Objectif** : Améliorer les performances si nécessaire

### Tâches
- [ ] Cache des listes de fichiers
- [ ] Compression/resize des previews si lent
- [ ] Débounce de la recherche si nécessaire
- [ ] Lazy loading des images

### Critère de validation
- L'extension reste fluide avec 1000+ images
- Temps de réponse < 100ms

---

## Phase 6 (Future) : Rust Integration
**Objectif** : Performance ultime

### Tâches
- [ ] Setup du projet Rust avec Cargo
- [ ] Bridge Node.js vers Rust (N-API)
- [ ] Implémenter le fuzzy matcher en Rust avec SIMD
- [ ] Intégration patterns frizbee/fff.nvim
- [ ] Benchmarks de performance

### Critère de validation
- Fuzzy search < 10ms pour 10K+ fichiers
- Build automatique du module Rust
- Tests de performance validés

---

## Notes Techniques

### Stack
- Frontend: TypeScript/React avec Raycast API
- Fuzzy Matching (Phase 4): TypeScript pur
- Fuzzy Matching (Phase 6): Rust avec SIMD

### Références
- `algo-reference/`: Implémentations de référence (fff.nvim + frizbee)
- `.claude/skills/raycast-extensions.skill`: Documentation Raycast API
- `CLAUDE.md`: Context et architecture du projet

### Prochaines étapes
1. Phase 0-3 : MVP complet et testable
2. Validation utilisateur
3. Décision sur Phase 4-6 selon besoins performance
