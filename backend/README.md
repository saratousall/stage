# Backend EduStage

Backend Django REST Framework pour la plateforme de gestion de stages EduStage.

## 🚀 Installation

### Prérequis
- Python 3.8+
- pip
- virtualenv (recommandé)

### Installation des dépendances

```bash
# Créer un environnement virtuel
python -m venv venv

# Activer l'environnement virtuel
# Sur Windows:
venv\Scripts\activate
# Sur Linux/Mac:
source venv/bin/activate

# Installer les dépendances
pip install -r requirements.txt
```

### Configuration

1. Copier le fichier d'environnement :
```bash
cp env.example .env
```

2. Modifier les variables dans `.env` selon vos besoins.

### Base de données

```bash
# Créer les migrations
python manage.py makemigrations

# Appliquer les migrations
python manage.py migrate

# Créer un superutilisateur
python manage.py createsuperuser
```

### Démarrage

```bash
# Démarrer le serveur
python manage.py runserver

# Ou utiliser le script de démarrage
python start.py
```

## 📁 Structure du projet

```
backend/
├── apps/
│   ├── accounts/          # Authentification et utilisateurs
│   ├── students/         # Profils étudiants
│   ├── professors/        # Profils professeurs
│   ├── companies/        # Profils entreprises
│   ├── missions/         # Gestion des missions
│   ├── evaluations/      # Évaluations de stage
│   └── reports/          # Rapports et journal de bord
├── edustage/             # Configuration Django
├── manage.py
├── requirements.txt
└── README.md
```

## 🔐 Authentification

Le système utilise JWT (JSON Web Tokens) pour l'authentification.

### Endpoints d'authentification

- `POST /api/auth/register/` - Inscription
- `POST /api/auth/login/` - Connexion
- `POST /api/auth/logout/` - Déconnexion
- `POST /api/auth/token/refresh/` - Rafraîchir le token
- `GET /api/auth/profile/` - Profil utilisateur
- `PUT /api/auth/profile/update/` - Modifier le profil
- `POST /api/auth/change-password/` - Changer le mot de passe

### Rôles utilisateur

- **student** : Étudiant
- **professor** : Professeur
- **company** : Entreprise

## 📊 API Endpoints

### Étudiants
- `GET /api/students/profile/` - Profil étudiant
- `GET /api/students/applications/` - Candidatures
- `GET /api/students/missions/` - Missions

### Professeurs
- `GET /api/professors/profile/` - Profil professeur
- `GET /api/professors/students/` - Étudiants supervisés
- `GET /api/professors/missions/` - Missions

### Entreprises
- `GET /api/companies/profile/` - Profil entreprise
- `GET /api/companies/offers/` - Offres créées
- `GET /api/companies/applications/` - Candidatures reçues

### Missions
- `GET /api/missions/` - Liste des missions
- `POST /api/missions/create/` - Créer une mission
- `GET /api/missions/<id>/` - Détails d'une mission
- `PUT /api/missions/<id>/update/` - Modifier une mission
- `POST /api/missions/<id>/apply/` - Postuler à une mission

### Évaluations
- `GET /api/evaluations/` - Liste des évaluations
- `POST /api/evaluations/create/` - Créer une évaluation
- `GET /api/evaluations/<id>/` - Détails d'une évaluation
- `PUT /api/evaluations/<id>/update/` - Modifier une évaluation

### Rapports
- `GET /api/reports/` - Liste des rapports
- `POST /api/reports/create/` - Créer un rapport
- `GET /api/reports/<id>/` - Détails d'un rapport
- `PUT /api/reports/<id>/update/` - Modifier un rapport
- `POST /api/reports/<id>/submit/` - Soumettre un rapport

### Journal de bord
- `GET /api/reports/logbook/` - Entrées du journal
- `POST /api/reports/logbook/create/` - Nouvelle entrée
- `GET /api/reports/logbook/<id>/` - Détails d'une entrée
- `PUT /api/reports/logbook/<id>/update/` - Modifier une entrée

## 🛠️ Développement

### Tests
```bash
python manage.py test
```

### Linting
```bash
# Installer flake8
pip install flake8

# Vérifier le code
flake8 .
```

### Documentation API
La documentation de l'API est disponible à l'adresse :
- Swagger UI : `http://localhost:8000/swagger/`
- ReDoc : `http://localhost:8000/redoc/`

## 📝 Notes

- Le système utilise SQLite par défaut pour le développement
- Les fichiers médias sont stockés dans le dossier `media/`
- Les logs sont stockés dans le dossier `logs/`
- CORS est configuré pour permettre les requêtes depuis le frontend React
