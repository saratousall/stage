# Guide de Test - Backend Étudiant

## 🚀 Méthode 1 : Script de test automatique (RECOMMANDÉ)

### Étape 1 : Installer requests (si pas déjà installé)
```bash
cd backend
pip install requests
```

### Étape 2 : Démarrer le serveur Django
```bash
python manage.py runserver
```

### Étape 3 : Exécuter le script de test
```bash
python test_student_api.py
```

Le script va :
- ✅ Créer un compte étudiant de test
- ✅ Se connecter
- ✅ Tester tous les endpoints étudiants
- ✅ Vérifier les permissions

---

## 🔧 Méthode 2 : Test manuel avec curl

### 1. Créer un compte étudiant
```bash
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_student",
    "email": "test@example.com",
    "first_name": "Test",
    "last_name": "Student",
    "password": "testpass123",
    "password_confirm": "testpass123",
    "role": "student",
    "student_id": "STU001",
    "field_of_study": "Informatique",
    "level": "L3"
  }'
```

**Résultat attendu :** Status 201 avec un token `access`

### 2. Se connecter (si le compte existe déjà)
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_student",
    "password": "testpass123"
  }'
```

**Résultat attendu :** Status 200 avec un token `access`

Copiez le token `access` de la réponse.

### 3. Tester le profil étudiant
```bash
curl -X GET http://localhost:8000/api/students/profile/ \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

**Résultat attendu :** Status 200 avec les données du profil

### 4. Tester les candidatures
```bash
curl -X GET http://localhost:8000/api/students/applications/ \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

**Résultat attendu :** Status 200 avec une liste (peut être vide)

### 5. Tester les missions
```bash
curl -X GET http://localhost:8000/api/students/missions/ \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

**Résultat attendu :** Status 200 avec une liste (peut être vide)

### 6. Tester les évaluations
```bash
curl -X GET http://localhost:8000/api/students/evaluations/ \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

**Résultat attendu :** Status 200 avec une liste (peut être vide)

### 7. Tester les permissions (avec un compte non-étudiant)
Si vous vous connectez avec un compte `professor` ou `company`, vous devriez obtenir :
```bash
Status 403 - Permission Denied
```

---

## 🌐 Méthode 3 : Test depuis le frontend

### 1. Démarrer le frontend
```bash
cd stage-path-main
npm run dev
```

### 2. Ouvrir le navigateur
- Aller sur `http://localhost:8080` (ou votre URL)
- Ouvrir la console développeur (F12)

### 3. Se connecter en tant qu'étudiant
- Aller sur la page de connexion
- Se connecter avec un compte étudiant

### 4. Vérifier les appels API
Dans la console, vous devriez voir :
- ✅ `GET /api/students/profile/` → 200 OK
- ✅ `GET /api/students/applications/` → 200 OK
- ✅ `GET /api/students/missions/` → 200 OK
- ✅ `GET /api/students/evaluations/` → 200 OK

---

## 🐍 Méthode 4 : Test avec le shell Django

### 1. Ouvrir le shell Django
```bash
cd backend
python manage.py shell
```

### 2. Tester dans le shell
```python
from apps.accounts.models import User
from apps.students.models import StudentProfile
from apps.missions.models import Application, Mission

# Vérifier qu'un étudiant existe
student = User.objects.filter(role='student').first()
print(f"Étudiant: {student}")

# Vérifier le profil
profile = StudentProfile.objects.filter(user=student).first()
print(f"Profil: {profile}")

# Vérifier les candidatures
applications = Application.objects.filter(student=student)
print(f"Candidatures: {applications.count()}")

# Vérifier les missions acceptées
accepted = applications.filter(status='accepted')
print(f"Acceptées: {accepted.count()}")
```

---

## ✅ Checklist de vérification

### Endpoints à tester :

- [ ] `GET /api/students/profile/` → Retourne le profil avec toutes les infos utilisateur
- [ ] `GET /api/students/applications/` → Retourne les candidatures de l'étudiant
- [ ] `GET /api/students/missions/` → Retourne les missions acceptées
- [ ] `GET /api/students/evaluations/` → Retourne les évaluations reçues

### Sécurité à vérifier :

- [ ] Un étudiant peut accéder à son profil → ✅ 200 OK
- [ ] Un professeur ne peut pas accéder → ❌ 403 Forbidden
- [ ] Une entreprise ne peut pas accéder → ❌ 403 Forbidden
- [ ] Sans token → ❌ 401 Unauthorized

### Données à vérifier :

- [ ] Le profil contient : username, email, full_name, student_id, level, etc.
- [ ] Les candidatures contiennent : mission_title, status, applied_at
- [ ] Les missions contiennent : title, company_name, status
- [ ] Les évaluations contiennent : mission_title, overall_rating, professor_name

---

## 🐛 Résolution des problèmes

### Erreur 401 Unauthorized
- Vérifiez que le token est bien inclus dans le header
- Vérifiez que le token n'est pas expiré
- Reconnectez-vous pour obtenir un nouveau token

### Erreur 403 Forbidden
- Vérifiez que l'utilisateur a le rôle `student`
- Vérifiez que vous utilisez le bon compte

### Erreur 404 Not Found
- Vérifiez que le serveur Django est démarré
- Vérifiez l'URL de l'endpoint
- Vérifiez les routes dans `urls.py`

### Erreur 500 Internal Server Error
- Vérifiez les logs Django dans le terminal
- Vérifiez que les migrations sont appliquées : `python manage.py migrate`

---

## 📊 Résultats attendus

### Profil étudiant (GET /api/students/profile/)
```json
{
  "id": 1,
  "user_id": 1,
  "username": "test_student",
  "email": "test@example.com",
  "first_name": "Test",
  "last_name": "Student",
  "full_name": "Test Student",
  "student_id": "STU001",
  "level": "L3",
  "field_of_study": "Informatique",
  ...
}
```

### Candidatures (GET /api/students/applications/)
```json
[
  {
    "id": 1,
    "mission_title": "Stage Développeur",
    "status": "pending",
    "applied_at": "2024-01-15T10:00:00Z"
  }
]
```

### Missions (GET /api/students/missions/)
```json
{
  "results": [
    {
      "id": 1,
      "title": "Stage Développeur",
      "company_name": "Tech Corp",
      "status": "published"
    }
  ]
}
```

---

## 🎯 Test rapide (1 minute)

```bash
# Terminal 1 : Démarrer Django
cd backend
python manage.py runserver

# Terminal 2 : Exécuter le test
cd backend
python test_student_api.py
```

Si tous les tests passent, c'est bon ! ✅

