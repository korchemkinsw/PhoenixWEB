from django.urls import include, path, re_path
from django.views.decorators.cache import cache_page

from .views import stream_company, stream_events, ListCompany, ListPanels, DetailCompany, DetailCompanyEvents, DetailGroup, ListGroupResponse

urlpatterns = [
    
    path("company/detail/<str:company_id>/", DetailCompany.as_view(), name="detail_company"),
    path("events/", include("pult4db_archives.urls")),
    path("company/groupdetail/<str:group_id>/", DetailGroup.as_view(), name="detail_group"),
    path("rrteams/", ListGroupResponse.as_view(), name="rrteams"),
    re_path(r'^stream-company/$', stream_company, name="stream-company"),
    re_path(r'^stream-events/(?P<company_id>[0-9]{4,6}[&/][0-9]{1,3})/', stream_events, name="stream-events"),
    re_path(r'company/detail/events/(?P<company_id>[0-9]{4,6}[&/][0-9]{1,3})', DetailCompanyEvents.as_view(), name="company_events"),
    re_path(r'^company', ListCompany.as_view(), name="list_company"),
    re_path(r'^panels', ListPanels.as_view(), name="list_panels"),
]
