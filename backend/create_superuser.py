#!/usr/bin/env python
"""
Script pour créer un superutilisateur par défaut
"""
import os
import django

# Configuration Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'edustage.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

# Créer un superutilisateur s'il n'existe pas
if not User.objects.filter(is_superuser=True).exists():
    user = User.objects.create_superuser(
        username='admin',
        email='admin@edustage.com',
        password='admin123',
        first_name='Admin',
        last_name='EduStage',
        role='professor'
    )
    print("Superutilisateur créé avec succès:")
    print("Nom d'utilisateur: admin")
    print("Mot de passe: admin123")
    print("Email: admin@edustage.com")
else:
    print("Un superutilisateur existe déjà.")
