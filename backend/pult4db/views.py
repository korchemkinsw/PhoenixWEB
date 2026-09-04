from django.core.cache import cache

from rest_framework import generics
from .models import Company, Panel, Groups, Groupresponse
from .serializers import MinCompanySerializer, MinPanelSerializer, DetailCompanySerializer, DetailGroupSerializer, ListGroupResponseSerializer

class ListPanels(generics.ListAPIView):
  queryset = Panel.objects.using('pult4db').all().exclude(panel_id__startswith = '*')
  serializer_class = MinPanelSerializer

class ListCompany(generics.ListAPIView):
  queryset = Company.objects.using('pult4db').all().exclude(company_id__startswith = '*')
  serializer_class = MinCompanySerializer

class DetailCompany(generics.RetrieveAPIView):
  queryset = Company.objects.using('pult4db').all().exclude(company_id__startswith = '*')
  serializer_class = DetailCompanySerializer
  lookup_field = 'company_id'

  def get_object(self):
    return Company.objects.using('pult4db').get(company_id=self.kwargs['company_id'].replace('&','#'))
  
class DetailGroup(generics.RetrieveAPIView):
  queryset = Groups.objects.using('pult4db').all()
  serializer_class = DetailGroupSerializer

  def get_object(self):
    return Groups.objects.using(
      'pult4db'
      ).get(
      panel=self.kwargs['group_id'].split('&', 2)[0], group_field=self.kwargs['group_id'].split('&', 2)[1]
      )
  
class ListGroupResponse(generics.ListAPIView):
  serializer_class = ListGroupResponseSerializer

  def get_queryset(self):
    return Groupresponse.objects.using('pult4db').filter(description__startswith = 'ГБР')
