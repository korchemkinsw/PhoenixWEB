from django.core.cache import cache

from rest_framework import generics
from .models import Company, Panel, Groups, GroupresponseGroup, Zones, Responsibles
from .serializers import (CompanySerializer, PanelListSerializer, CompanyDetalSerializer,
                         GroupresponseGroupSerializer, ZoneSerializer, ResponsiblesSerializer, GroupPicturesSerialiser)

class ListPanels(generics.ListAPIView):
  queryset = Panel.objects.using('pult4db').all().exclude(panel_id__startswith = '*')
  serializer_class = PanelListSerializer

class ListCompany(generics.ListAPIView):
  queryset = Company.objects.using('pult4db').all().exclude(company_id__startswith = '*')
  serializer_class = CompanySerializer

class DetailCompany(generics.RetrieveAPIView):
  queryset = Company.objects.using('pult4db').all().exclude(company_id__startswith = '*')
  serializer_class = CompanyDetalSerializer
  lookup_field = 'company_id'

  def get_object(self):
    return Company.objects.using('pult4db').get(company_id=self.kwargs['company_id'].replace('-','#'))
  
class ListGroupresponseGroup(generics.ListAPIView):
  serializer_class = GroupresponseGroupSerializer

  def get_queryset(self):
    return GroupresponseGroup.objects.using('pult4db').filter(
      panel_id = self.request.query_params.get('panel')).filter(
      group_field = self.request.query_params.get('group'))
  
class ListZones(generics.ListAPIView):
  serializer_class = ZoneSerializer

  def get_queryset(self):
    return Zones.objects.using('pult4db').filter(
      panel_id = self.request.query_params.get('panel')).filter(
      group_field = self.request.query_params.get('group'))
  
class ListResponsibles(generics.ListAPIView):
  serializer_class = ResponsiblesSerializer

  def get_queryset(self):
    return Responsibles.objects.using('pult4db').filter(
      panel_id = self.request.query_params.get('panel')).filter(
      group_field = self.request.query_params.get('group'))
  
class DetailGroup(generics.RetrieveAPIView):
  serializer_class = GroupPicturesSerialiser

  def get_object(self):
    try:
      group = Groups.objects.using('pult4db').get(panel__panel_id=self.kwargs['group'].split('-',2)[0], group_field=self.kwargs['group'].split('-',2)[1])
    except:
      group = None
    return group