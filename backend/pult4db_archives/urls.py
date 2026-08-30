from django.urls import include, path, re_path

from .views import ListEvents

urlpatterns = [
  re_path(r'', ListEvents.as_view(), name="events"),
]