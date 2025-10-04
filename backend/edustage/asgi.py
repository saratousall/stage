"""
ASGI config for edustage project.
"""

import os

from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'edustage.settings')

application = get_asgi_application()
