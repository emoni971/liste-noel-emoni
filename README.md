# La liste de Noël d'Emoni

## Modifier un cadeau
Tout est dans **gifts.json**. Chaque cadeau ressemble à ceci :

```json
{
  "nom": "Nom du cadeau",
  "description": "Ce que je cherche",
  "prix": "≈ 30 €",
  "lien": "https://lien-vers-le-produit",
  "recherche": "mots pour une recherche Google (si pas de lien)",
  "inspiration": "mots pour une recherche Pinterest",
  "photos": ["photos/mon-image.jpg"],
  "illustration": "echarpe",
  "budget": "petit | moyen | grand",
  "genre": "objet | moment",
  "ambiance": "cocooning | bien-etre | pratique | elegant",
  "aPlusieurs": false
}
```

- Laisse `"lien": ""` vide s'il n'y a pas encore de lien.
- `photos` : mets tes images dans le dossier **photos**, puis écris leur nom ici. S'il n'y a pas de photo, l'illustration s'affiche.
- `budget`, `genre`, `ambiance` et `aPlusieurs` servent au jeu de la lutine.
- Attention aux virgules : chaque cadeau est séparé du suivant par une virgule, sauf le dernier.

## Musique
« Douce nuit » (Franz Gruber, 1818, domaine public), jouée en boîte à musique : `music/douce-nuit.m4a`.
