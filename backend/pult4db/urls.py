from django.urls import include, path, re_path
from django.views.decorators.cache import cache_page

from .views import ListCompany, ListPanels, DetailCompany, DetailGroup, ListGroupResponse

urlpatterns = [
    path("rrteams/", ListGroupResponse.as_view(), name="rrteams"),
    path("events/", include("pult4db_archives.urls")),
    path("company/detail/<str:company_id>/", DetailCompany.as_view(), name="detail_company"),
    path("company/groupdetail/<str:group_id>/", DetailGroup.as_view(), name="detail_group"),
    re_path(r'^company', ListCompany.as_view(), name="list_company"),
    re_path(r'^panels', ListPanels.as_view(), name="list_panels"),
]
