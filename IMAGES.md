# Guide des Images de Cartes

## Placement des Images

Toutes les images doivent être placées dans:

```
backend/public/images/cartes/
```

## Spécifications Techniques

### Format
- **Type**: JPEG (.jpg) ou PNG (.png)
- **Résolution**: Minimum 600×1000 pixels (format portrait)
- **Ratio**: 2:3 (largeur:hauteur)
- **Taille**: Maximum 200KB par image (optimisé)
- **Qualité**: Images nettes, bien éclairées, couleurs vives

### Nommage

**Important**: Tous les noms de fichiers doivent être en **minuscules** avec des **tirets**.

**Format général**: `[nom-de-la-carte].jpg`

## Liste Complète des 78 Cartes

### Arcanes Majeurs (22 cartes)

| ID | Nom de la Carte | Nom du Fichier |
|----|-----------------|----------------|
| 0 | Le Mat | `le-mat.jpg` |
| 1 | Le Bateleur | `le-bateleur.jpg` |
| 2 | La Papesse | `la-papesse.jpg` |
| 3 | L'Impératrice | `l-imperatrice.jpg` |
| 4 | L'Empereur | `l-empereur.jpg` |
| 5 | Le Pape | `le-pape.jpg` |
| 6 | L'Amoureux | `l-amoureux.jpg` |
| 7 | Le Chariot | `le-chariot.jpg` |
| 8 | La Justice | `la-justice.jpg` |
| 9 | L'Hermite | `l-hermite.jpg` |
| 10 | La Roue de Fortune | `la-roue-de-fortune.jpg` |
| 11 | La Force | `la-force.jpg` |
| 12 | Le Pendu | `le-pendu.jpg` |
| 13 | L'arcane sans nom | `arcane-xiii.jpg` |
| 14 | Tempérance | `temperance.jpg` |
| 15 | Le Diable | `le-diable.jpg` |
| 16 | La Maison Dieu | `la-maison-dieu.jpg` |
| 17 | L'Étoile | `l-etoile.jpg` |
| 18 | La Lune | `la-lune.jpg` |
| 19 | Le Soleil | `le-soleil.jpg` |
| 20 | Le Jugement | `le-jugement.jpg` |
| 21 | Le Monde | `le-monde.jpg` |

### Arcanes Mineurs (56 cartes)

#### Bâtons (14 cartes)
- `as-de-batons.jpg`
- `2-de-batons.jpg`
- `3-de-batons.jpg`
- `4-de-batons.jpg`
- `5-de-batons.jpg`
- `6-de-batons.jpg`
- `7-de-batons.jpg`
- `8-de-batons.jpg`
- `9-de-batons.jpg`
- `10-de-batons.jpg`
- `valet-de-batons.jpg`
- `cavalier-de-batons.jpg`
- `reine-de-batons.jpg`
- `roi-de-batons.jpg`

#### Coupes (14 cartes)
- `as-de-coupes.jpg`
- `2-de-coupes.jpg`
- `3-de-coupes.jpg`
- `4-de-coupes.jpg`
- `5-de-coupes.jpg`
- `6-de-coupes.jpg`
- `7-de-coupes.jpg`
- `8-de-coupes.jpg`
- `9-de-coupes.jpg`
- `10-de-coupes.jpg`
- `valet-de-coupes.jpg`
- `cavalier-de-coupes.jpg`
- `reine-de-coupes.jpg`
- `roi-de-coupes.jpg`

#### Épées (14 cartes)
- `as-de-epees.jpg`
- `2-de-epees.jpg`
- `3-de-epees.jpg`
- `4-de-epees.jpg`
- `5-de-epees.jpg`
- `6-de-epees.jpg`
- `7-de-epees.jpg`
- `8-de-epees.jpg`
- `9-de-epees.jpg`
- `10-de-epees.jpg`
- `valet-de-epees.jpg`
- `cavalier-de-epees.jpg`
- `reine-de-epees.jpg`
- `roi-de-epees.jpg`

#### Deniers (14 cartes)
- `as-de-deniers.jpg`
- `2-de-deniers.jpg`
- `3-de-deniers.jpg`
- `4-de-deniers.jpg`
- `5-de-deniers.jpg`
- `6-de-deniers.jpg`
- `7-de-deniers.jpg`
- `8-de-deniers.jpg`
- `9-de-deniers.jpg`
- `10-de-deniers.jpg`
- `valet-de-deniers.jpg`
- `cavalier-de-deniers.jpg`
- `reine-de-deniers.jpg`
- `roi-de-deniers.jpg`

## Sources d'Images

### Domaine Public
- **Wikimedia Commons**: https://commons.wikimedia.org/
  - Recherchez "Tarot de Marseille"
  - Vérifiez la licence (domaine public ou CC0)

### Decks Commerciaux
Si vous achetez un deck commercial, assurez-vous d'avoir:
- Permission d'utiliser les images numériquement
- Licence commerciale si vous déployez publiquement
- Respect du copyright du créateur

### Création Personnalisée
Vous pouvez créer ou scanner vos propres cartes à condition de:
- Respecter les droits d'auteur du deck original
- Utiliser un scanner haute résolution (300 DPI minimum)
- Optimiser les images après numérisation

## Optimisation des Images

### Avec ImageMagick

Installer ImageMagick:
```bash
# Ubuntu/Debian
sudo apt-get install imagemagick

# macOS
brew install imagemagick
```

Optimiser toutes les images:
```bash
cd backend/public/images/cartes

# Redimensionner à 600x1000px avec qualité 85%
mogrify -resize 600x1000 -quality 85 *.jpg
```

### Avec un outil en ligne
- **TinyPNG**: https://tinypng.com/
- **ImageOptim** (macOS): https://imageoptim.com/

## Vérification

### Script de vérification (Bash)

Créez un fichier `check-images.sh`:

```bash
#!/bin/bash

IMAGES_DIR="backend/public/images/cartes"
MISSING=0

# Liste des arcanes majeurs
MAJORS=(
  "le-mat" "le-bateleur" "la-papesse" "l-imperatrice" "l-empereur"
  "le-pape" "l-amoureux" "le-chariot" "la-justice" "l-hermite"
  "la-roue-de-fortune" "la-force" "le-pendu" "arcane-xiii"
  "temperance" "le-diable" "la-maison-dieu" "l-etoile"
  "la-lune" "le-soleil" "le-jugement" "le-monde"
)

# Vérifier les arcanes majeurs
for card in "${MAJORS[@]}"; do
  if [[ ! -f "$IMAGES_DIR/$card.jpg" && ! -f "$IMAGES_DIR/$card.png" ]]; then
    echo "❌ Manquant: $card"
    ((MISSING++))
  fi
done

# Vérifier les arcanes mineurs
SUITS=("batons" "coupes" "epees" "deniers")
VALUES=("as" "2" "3" "4" "5" "6" "7" "8" "9" "10" "valet" "cavalier" "reine" "roi")

for suit in "${SUITS[@]}"; do
  for value in "${VALUES[@]}"; do
    card="$value-de-$suit"
    if [[ ! -f "$IMAGES_DIR/$card.jpg" && ! -f "$IMAGES_DIR/$card.png" ]]; then
      echo "❌ Manquant: $card"
      ((MISSING++))
    fi
  done
done

if [ $MISSING -eq 0 ]; then
  echo "✅ Toutes les 78 cartes sont présentes!"
else
  echo "⚠️  $MISSING carte(s) manquante(s)"
  exit 1
fi
```

Utilisation:
```bash
chmod +x check-images.sh
./check-images.sh
```

## Troubleshooting

### Erreur: "Image non trouvée"

1. Vérifiez le nom exact du fichier (sensible à la casse)
2. Vérifiez l'extension (.jpg vs .png)
3. Vérifiez le chemin complet
4. Vérifiez les permissions de lecture:
   ```bash
   chmod 644 backend/public/images/cartes/*.jpg
   ```

### Images trop grandes

Si les temps de chargement sont lents:
1. Réduisez la résolution (600x1000 recommandé)
2. Réduisez la qualité JPEG (70-85%)
3. Considérez la conversion en WebP pour les navigateurs modernes

### Qualité insuffisante pour Claude

Claude analyse les détails visuels. Si les interprétations sont génériques:
1. Augmentez la résolution (jusqu'à 1000x1666)
2. Améliorez la qualité (90-95%)
3. Assurez-vous d'un bon éclairage et contraste
4. Évitez les images floues ou pixelisées

## Licence et Copyright

**Important**: Assurez-vous d'avoir le droit d'utiliser les images que vous choisissez.

- Images du domaine public: ✅ OK
- Images sous licence CC0: ✅ OK
- Images sous CC-BY: ✅ OK avec attribution
- Images commerciales: ⚠️ Vérifiez la licence
- Images scannées: ⚠️ Respectez le copyright du deck

En cas de doute, consultez un avocat spécialisé en propriété intellectuelle.
