# Contribuer à Netrunner France

Merci de donner un coup de main ! Une date d'événement à corriger, une faute de frappe, un nouvel article : toutes les contributions sont les bienvenues, même si vous débutez avec Git.

Une question ou une idée ? Venez en parler sur [notre Discord](https://discord.gg/pM94Stf).

## 1. Proposer une modification

### 1.1. Une petite correction, depuis GitHub

1. Ouvrez le fichier sur GitHub. La page d'accueil et l'agenda sont dans [`index.html`](index.html), les articles dans [`html/`](html).
2. Cliquez sur le crayon, puis faites votre modification.
3. Enregistrez avec « Commit changes », puis suivez les étapes pour ouvrir une pull request (PR).

GitHub crée pour vous une copie du site et une branche. Rien n'est publié tant que la PR n'est pas acceptée.

### 1.2. Une modification plus importante, sur votre ordinateur

1. Partez de la dernière version de `main`.
2. Créez une branche nommée `AAAAMMJJ_sujet`, par exemple `20260312_article_system_gateway_decks`.
3. Ouvrez les pages dans votre navigateur pour voir le résultat : il n'y a rien à installer.
4. Ouvrez une PR vers `main`.

Pour un nouvel article ou un gros changement, parlez-en d'abord sur Discord : cela évite de travailler pour rien.

## 2. Écrire un commit

Un commit correspond à un seul sujet. Son titre commence par un [gitmoji](https://gitmoji.dev), suivi de ce que fait le commit :

```
🐛 fix broken guide link on homepage
```

- **Court** : environ 50 caractères, 72 au maximum, sans point final.
- **À l'impératif** : `fix`, `add`, `update`, et pas `fixed` ou `adding`.
- **En anglais de préférence**, mais le français est accepté.
- **Le pourquoi, si besoin** : laissez une ligne vide sous le titre, puis expliquez la raison. Le diff montre déjà ce qui a changé.

Voici les gitmojis les plus utiles ici :

| Gitmoji | Pour | Exemple |
|---|---|---|
| 📝 | Un article ou de la documentation | `📝 add system gateway decks article` |
| 💬 | Un texte existant, l'agenda | `💬 update toulouse meetup hours` |
| ✏️ | Une faute de frappe | `✏️ fix typos in history article` |
| 🐛 | Un bug, un lien cassé | `🐛 fix broken guide link on homepage` |
| ✨ | Une nouvelle page ou fonctionnalité | `✨ add latest articles section on homepage` |
| 💄 | L'apparence | `💄 improve agenda on mobile` |
| 🍱 | Les images | `🍱 replace battlebox pictures` |
| ♿️ | L'accessibilité | `♿️ describe images in worlds article` |
| 🔍️ | Le référencement (SEO) | `🔍️ add page descriptions` |
| 🔥 | Une suppression | `🔥 remove unused images` |
| 🚧 | Un travail en cours | `🚧 draft system gateway decks article` |
| 🧑‍💻 | Les outils et guides de contribution | `🧑‍💻 add pull request template` |

Vous hésitez entre deux ? Prenez celui qui vous semble le plus proche, ce n'est pas grave.

## 3. Ouvrir une pull request

- **Un seul sujet par PR** : elle sera relue plus vite, et plus facile à annuler en cas de souci.
- **Le titre suit les règles d'un commit** : au moment de la fusion, toute la PR devient un seul commit, qui porte ce titre. Vos commits intermédiaires n'ont donc pas besoin d'être parfaits.
- **La description** répond à trois questions : quel est le problème, que proposez-vous, comment l'avez-vous vérifié ? Elle peut être en français.
- **Une capture d'écran** aide beaucoup si le changement est visible.
- **Le travail n'est pas fini ?** Ouvrez la PR en brouillon (« Draft »).

## 4. Vérifier ses changements

- Les pages modifiées s'affichent bien sur ordinateur et sur mobile.
- Les nouveaux liens et les nouvelles images fonctionnent, et chaque image a un texte alternatif (`alt`) utile, en français.
- Sur une page nouvelle ou copiée, le `<title>`, la description et les balises `og:` correspondent bien à cette page.

Si vous n'avez pas pu tout vérifier, dites-le simplement dans la PR.

## 5. Après l'ouverture de la PR

Une personne de l'équipe relit la PR, propose parfois des changements, puis la fusionne avec « Squash and merge ». Le site est mis à jour automatiquement dans les minutes qui suivent.

## 6. Utiliser une IA

C'est possible. Les règles pour les agents sont dans [`AGENTS.md`](AGENTS.md). Relisez ce que l'IA a produit avant d'ouvrir la PR : c'est vous qui la proposez.
