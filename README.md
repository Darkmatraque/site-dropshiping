# NOMA — Boutique en ligne

Boutique responsive en français, CHF, catalogue multi-catégories, recherche, tri, fiches, favoris, panier persistant et tunnel de commande. Les neuf produits, prix et visuels sont des exemples à remplacer par le catalogue réel du fournisseur.

## Lancer en local
Node.js 20 ou plus récent, sans dépendance npm :
```sh
npm start
```
Ouvrir http://localhost:3000. Le mode démo ne collectera ni données de carte ni adresse. Le site peut également être prévisualisé comme site statique, mais le paiement nécessite le serveur.

## Stripe Checkout
Déployer le serveur Node sur un hébergeur web et fournir ses variables d'environnement (ne jamais publier les clés dans GitHub) :
- `STRIPE_SECRET_KEY` : clé de test Stripe (`sk_test_…`).
- `PUBLIC_URL` : URL HTTPS de la boutique, sans chemin.
- `PORT` : port fourni par l'hébergeur.

Le serveur calcule les montants à partir de products.js, valide les quantités et génère une session Stripe. Stripe collecte les informations de paiement et de livraison. La confirmation vérifie le statut auprès de Stripe. En mode test aucun argent réel n'est collecté.

## Avant une ouverture commerciale
- Sélectionner les fournisseurs, remplacer les images de présentation (générées), descriptions, prix et caractéristiques par des informations vérifiées. Confirmer stocks, frais, taxes et délais.
- Fournir identité légale, CGV, politique de confidentialité, contact, retours et livraison. Remplacer les écrans d'information provisoires.
- Configurer Stripe, vérifier les conditions de vente et la fiscalité, tester en mode test.
- Mettre en place les webhooks Stripe authentifiés, le stockage des commandes, les confirmations, le suivi et l'envoi au fournisseur. La présente base n'automatise pas l'exécution de commandes.
- Seulement après ces étapes, renseigner une clé Stripe live et `ENABLE_LIVE_PAYMENTS=true` sur l'hébergeur, et remplacer les mentions de démonstration de l'interface.

## Modifier le catalogue
`products.js` est la source commune du catalogue et des prix (centimes de CHF), catégories, frais de livraison. Les visuels sont dans `assets/`. `style.css` contient les réglages de design. `app.js` traite l'interface et le panier.

## Visuels
Photographies d'illustration générées (non photos certifiées des articles fournisseurs). Hero : scène éditoriale d'objets du quotidien et photographie sur console de bois. Catalogue : grille photo de neuf objets, découpée en vignettes.
