from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path('admin/', admin.site.urls),
    path('web_api/', include('pult4db.urls')),
    path('web_api/', include("pult4db_archives.urls")),
]
