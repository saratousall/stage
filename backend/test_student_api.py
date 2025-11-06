#!/usr/bin/env python
"""
Script de test pour vérifier les endpoints étudiants
Utilisation: python test_student_api.py
"""
import requests
import json

BASE_URL = "http://localhost:8000/api"

def print_section(title):
    """Affiche une section"""
    print("\n" + "="*60)
    print(f"  {title}")
    print("="*60)

def test_register_student():
    """Test d'inscription d'un étudiant"""
    print_section("1. TEST D'INSCRIPTION ÉTUDIANT")
    
    url = f"{BASE_URL}/auth/register/"
    data = {
        "username": "test_student",
        "email": "test.student@example.com",
        "first_name": "Test",
        "last_name": "Student",
        "password": "testpass123",
        "password_confirm": "testpass123",
        "role": "student",
        "student_id": "STU001",
        "field_of_study": "Informatique",
        "level": "L3"
    }
    
    response = requests.post(url, json=data)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 201:
        result = response.json()
        print("✅ Inscription réussie!")
        print(f"Token reçu: {result.get('access', 'N/A')[:50]}...")
        return result.get('access')
    else:
        print(f"❌ Erreur: {response.text}")
        return None

def test_login(username, password):
    """Test de connexion"""
    print_section("2. TEST DE CONNEXION")
    
    url = f"{BASE_URL}/auth/login/"
    data = {
        "username": username,
        "password": password
    }
    
    response = requests.post(url, json=data)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print("✅ Connexion réussie!")
        print(f"Token reçu: {result.get('access', 'N/A')[:50]}...")
        return result.get('access')
    else:
        print(f"❌ Erreur: {response.text}")
        return None

def test_student_profile(token):
    """Test du profil étudiant"""
    print_section("3. TEST PROFIL ÉTUDIANT (GET)")
    
    url = f"{BASE_URL}/students/profile/"
    headers = {"Authorization": f"Bearer {token}"}
    
    response = requests.get(url, headers=headers)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print("✅ Profil récupéré avec succès!")
        print(f"Nom complet: {result.get('full_name', 'N/A')}")
        print(f"Email: {result.get('email', 'N/A')}")
        print(f"Student ID: {result.get('student_id', 'N/A')}")
        print(f"Niveau: {result.get('level', 'N/A')}")
        return True
    else:
        print(f"❌ Erreur: {response.text}")
        return False

def test_student_applications(token):
    """Test des candidatures étudiant"""
    print_section("4. TEST CANDIDATURES ÉTUDIANT (GET)")
    
    url = f"{BASE_URL}/students/applications/"
    headers = {"Authorization": f"Bearer {token}"}
    
    response = requests.get(url, headers=headers)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print(f"✅ Candidatures récupérées: {len(result)} candidature(s)")
        if result:
            for app in result[:3]:  # Afficher les 3 premières
                print(f"  - {app.get('mission_title', 'N/A')} ({app.get('status', 'N/A')})")
        return True
    else:
        print(f"❌ Erreur: {response.text}")
        return False

def test_student_missions(token):
    """Test des missions étudiant"""
    print_section("5. TEST MISSIONS ÉTUDIANT (GET)")
    
    url = f"{BASE_URL}/students/missions/"
    headers = {"Authorization": f"Bearer {token}"}
    
    response = requests.get(url, headers=headers)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print(f"✅ Missions récupérées: {len(result.get('results', result))} mission(s)")
        if result.get('results', result):
            missions = result.get('results', result)
            for mission in missions[:3]:  # Afficher les 3 premières
                print(f"  - {mission.get('title', 'N/A')}")
        return True
    else:
        print(f"❌ Erreur: {response.text}")
        return False

def test_student_evaluations(token):
    """Test des évaluations étudiant"""
    print_section("6. TEST ÉVALUATIONS ÉTUDIANT (GET)")
    
    url = f"{BASE_URL}/students/evaluations/"
    headers = {"Authorization": f"Bearer {token}"}
    
    response = requests.get(url, headers=headers)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        result = response.json()
        print(f"✅ Évaluations récupérées: {len(result.get('results', result))} évaluation(s)")
        if result.get('results', result):
            evals = result.get('results', result)
            for eval_item in evals[:3]:  # Afficher les 3 premières
                print(f"  - {eval_item.get('mission_title', 'N/A')} (Note: {eval_item.get('overall_rating', 'N/A')})")
        return True
    else:
        print(f"❌ Erreur: {response.text}")
        return False

def test_permission_denied(token):
    """Test que les non-étudiants ne peuvent pas accéder"""
    print_section("7. TEST PERMISSIONS (Doit échouer pour non-étudiant)")
    
    url = f"{BASE_URL}/students/profile/"
    headers = {"Authorization": f"Bearer {token}"}
    
    response = requests.get(url, headers=headers)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 403:
        print("✅ Permission correctement refusée!")
        return True
    else:
        print(f"⚠️  Status inattendu: {response.status_code}")
        return False

def main():
    """Fonction principale"""
    print("\n" + "="*60)
    print("  TEST DES ENDPOINTS ÉTUDIANTS")
    print("="*60)
    print("\n⚠️  Assurez-vous que le serveur Django est démarré!")
    print("   Commande: python manage.py runserver\n")
    
    # Test 1: Inscription
    token = test_register_student()
    
    # Si l'inscription échoue (utilisateur existe déjà), essayer de se connecter
    if not token:
        print("\n⚠️  L'utilisateur existe peut-être déjà. Tentative de connexion...")
        token = test_login("test_student", "testpass123")
    
    if not token:
        print("\n❌ Impossible d'obtenir un token. Vérifiez que le serveur est démarré.")
        return
    
    # Tests avec le token
    test_student_profile(token)
    test_student_applications(token)
    test_student_missions(token)
    test_student_evaluations(token)
    
    print("\n" + "="*60)
    print("  RÉSUMÉ DES TESTS")
    print("="*60)
    print("\n✅ Tests terminés!")
    print("\nPour tester manuellement avec curl:")
    print(f"curl -H 'Authorization: Bearer {token[:50]}...' http://localhost:8000/api/students/profile/")
    print("\n")

if __name__ == "__main__":
    try:
        main()
    except requests.exceptions.ConnectionError:
        print("\n❌ ERREUR: Impossible de se connecter au serveur Django!")
        print("   Assurez-vous que le serveur est démarré:")
        print("   cd backend && python manage.py runserver")
    except Exception as e:
        print(f"\n❌ ERREUR: {e}")

