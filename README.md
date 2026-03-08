# ex_react26_abir_mosrati

Projet React prêt pour le rendu.

## Installation

```bash
npm install
```

## Lancer json-server

```bash
npm run server
```

## Lancer le projet

```bash
npm run dev
```

## Adresse

- Front : http://localhost:5173
- API : http://localhost:3001/properties

## Travail couvert

- affichage des propriétés depuis l'API
- recherche par prix minimum et prix maximum en temps réel
- bouton réserver pour les propriétés disponibles
- incrémentation du nombre de vue avant redirection
- route `/reserve?id=id`
- formulaire de réservation dans `ReservationForm`
- calcul de la durée avec la formule demandée
- calcul du prix total
- réinitialisation du formulaire après validation
- mise à jour de la propriété en indisponible
- message de confirmation
- redirection après 5 secondes
- bouton ajouter une évaluation
- liste déroulante de 1 à 5
- affichage de la note dans la console
- calcul et affichage de la moyenne avec Zustand
- alerte `Propriété excellente !` si moyenne > 4.5
