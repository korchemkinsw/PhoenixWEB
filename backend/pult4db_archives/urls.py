from django.urls import re_path

from .views import ListEvents

urlpatterns = [
  re_path(r'events', ListEvents.as_view(), name="events"),
]