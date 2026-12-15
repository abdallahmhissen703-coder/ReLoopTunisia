
# ReLoop Tunisia ♻️

## 1. Présentation du projet

**ReLoop Tunisia** est une plateforme web qui encourage l'économie circulaire en Tunisie.

Elle permet aux utilisateurs de donner une seconde vie aux produits grâce à la vente, au don, à l'échange et à la réparation.

### Fonctionnalités principales
- Publier des produits à vendre ou à donner.
- Consulter et rechercher les produits.
- Filtrer les produits par catégorie et par ville.
- Modifier les annonces.
- Ajouter des images aux produits.
- Consulter les détails d'un produit.
- Réserver des produits.
- Découvrir des ateliers de réparation.
- Envoyer des demandes de réparation.
- Évaluer les ateliers.

## 2. Technologies utilisées

### Frontend
- Angular 22
- TypeScript
- HTML5 et CSS3
- RxJS
- Angular Router
- Reactive Forms
- HttpClient

### Backend
- Java 27
- Spring Boot 4.1.2
- Spring Data JPA
- Hibernate
- MySQL 8
- Gradle
- Jakarta Validation
- BCrypt

### Outils
- IntelliJ IDEA
- MySQL Workbench
- Postman
- Git et GitHub

## 3. Architecture du frontend Angular

Le frontend est organisé en plusieurs parties :

```text
src/app/
├── components/
│   ├── home/
│   ├── navbar/
│   ├── listings/
│   ├── listing-form/
│   ├── listing-details/
│   └── listing-details-button/
├── model/
├── service/
├── pipes/
├── app.routes.ts
├── app.config.ts
└── app.ts
```

- **components/** : contient les composants de l'interface.
- **model/** : contient les interfaces TypeScript.
- **service/** : communique avec les API Spring Boot.
- **pipes/** : contient les pipes personnalisés.
- **app.routes.ts** : définit la navigation entre les pages.

## 4. Navigation Angular

Les routes principales sont :

| Route | Fonction |
|---|---|
| `/` | Page d'accueil |
| `/listings` | Catalogue des produits |
| `/listing/new` | Ajouter un produit |
| `/listing/edit/:id` | Modifier un produit |
| `/listing/:id` | Consulter les détails |

La navigation utilise Angular Router.

## 5. Concepts Angular utilisés

### Data Binding
- Interpolation : `{{ listing.title }}`
- Property Binding : `[src]="getImageUrl(listing.imageUrl)"`
- Event Binding : `(click)="onSubmit()"`
- Two-way Binding : `[(ngModel)]`

### Directives
- `*ngIf` : affichage conditionnel.
- `*ngFor` : affichage d'une liste.
- `ngClass` : application dynamique de classes CSS.

### Communication entre composants
Le composant enfant `ListingDetailsButton` utilise :
- `@Input()` pour recevoir l'identifiant du produit.
- `@Output()` et `EventEmitter` pour transmettre l'événement au composant parent.

### Pipes
- `DatePipe` : formater les dates.
- `ListingTypePipe` : transformer les types d'annonces en libellés français.

### Cycle de vie
`ngOnInit()` est utilisé pour charger les données lors de l'initialisation des composants.

### Formulaires
Les formulaires réactifs utilisent :
- `FormGroup`
- `FormBuilder`
- `Validators`
- Des messages d'erreur pour les champs invalides.

## 6. Communication Frontend / Backend

Le frontend utilise Angular HttpClient pour communiquer avec les API REST Spring Boot.

Adresse du backend :

`http://localhost:8081`

Principaux endpoints :

| Ressource | Endpoint |
|---|---|
| Users | `/api/users` |
| Categories | `/api/categories` |
| Listings | `/api/listings` |
| Reservations | `/api/reservations` |
| Workshops | `/api/workshops` |
| Repair Requests | `/api/repair-requests` |
| Reviews | `/api/reviews` |
| Images | `/api/images` |

Les opérations HTTP utilisées sont :
- GET : récupérer les données.
- POST : créer une ressource.
- PUT : modifier une ressource.
- DELETE : supprimer une ressource.

Le service `ListingService` centralise les appels HTTP liés aux annonces.

## 7. Base de données

La base de données MySQL utilisée est :

`reloop_tunisia`

Les principales entités sont :

| Entité | Description |
|---|---|
| User | Informations des utilisateurs |
| Category | Catégories des produits |
| Listing | Annonces des produits |
| Reservation | Réservations |
| Workshop | Ateliers de réparation |
| RepairRequest | Demandes de réparation |
| Review | Avis et évaluations |

## 8. Validation et gestion des erreurs

Le frontend vérifie les données avant leur envoi au backend.

Les validations comprennent :
- Champs obligatoires.
- Longueur minimale et maximale.
- Prix non négatif.
- Sélection obligatoire d'une catégorie.
- Vérification des fichiers image.

Le backend utilise Jakarta Validation et un gestionnaire global des exceptions.

Le frontend affiche des messages lorsqu'une opération échoue.

## 9. Installation et lancement

### Prérequis
- Node.js compatible avec Angular CLI 22.
- Angular CLI.
- Java 27.
- MySQL 8.
- IntelliJ IDEA.

### Lancement du backend
1. Démarrer MySQL.
2. Ouvrir le projet Spring Boot.
3. Vérifier la configuration de la base de données.
4. Lancer l'application Spring Boot.

Backend :

`http://localhost:8081`

### Lancement du frontend
Dans le dossier `reloop-frontend`, exécuter :

```bash
npm install
npm start
```

Frontend :

`http://localhost:4200`

## 10. Objectif du projet

ReLoop Tunisia vise à réduire le gaspillage et à promouvoir une consommation plus responsable en facilitant la réutilisation, le don, l'échange et la réparation des produits.

**ReLoop Tunisia — Donnons une seconde vie aux produits ! ♻️**
