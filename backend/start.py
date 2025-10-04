#!/usr/bin/env python
"""
Script de démarrage pour le backend EduStage
"""
import os
import sys
import django
from django.core.management import execute_from_command_line

def main():
    """Démarre le serveur Django"""
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'edustage.settings')
    django.setup()
    
    # Créer les migrations
    print("Création des migrations...")
    execute_from_command_line(['manage.py', 'makemigrations'])
    
    # Appliquer les migrations
    print("Application des migrations...")
    execute_from_command_line(['manage.py', 'migrate'])
    
    # Créer un superutilisateur si nécessaire
    from django.contrib.auth import get_user_model
    User = get_user_model()
    
    if not User.objects.filter(is_superuser=True).exists():
        print("Création d'un superutilisateur...")
        execute_from_command_line(['manage.py', 'createsuperuser'])
    
    # Démarrer le serveur
    print("Démarrage du serveur...")
    execute_from_command_line(['manage.py', 'runserver', '0.0.0.0:8000'])

if __name__ == '__main__':
    main()
