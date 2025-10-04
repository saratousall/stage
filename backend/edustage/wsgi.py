"""
WSGI config for edustage project.
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'edustage.settings')

application = get_wsgi_application()
