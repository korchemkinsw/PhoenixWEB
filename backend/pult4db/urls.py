from django.urls import path, re_path
from django.views.decorators.cache import cache_page

from .views import ListCompany, ListPanels, DetailCompany, ListGroupresponseGroup, ListZones, ListResponsibles, DetailGroup

urlpatterns = [
    path("panels/", ListPanels.as_view(), name="list_panels"),
    path("company/<str:company_id>/", DetailCompany.as_view(), name="detail_company"),
    path("groups/<str:group>/", DetailGroup.as_view(), name="detail_group"),
    re_path(r'^company', ListCompany.as_view(), name="list_company"),
    re_path(r'^groupresponse', ListGroupresponseGroup.as_view(), name="list_groupresponse"),
    re_path(r'^zones', ListZones.as_view(), name="list_zones"),
    re_path(r'^responsibles', ListResponsibles.as_view(), name="list_responsibles"),
]
