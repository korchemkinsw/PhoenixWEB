import json
import datetime
from dateutil.relativedelta import relativedelta

from django.http import StreamingHttpResponse
from django.core.cache import cache

from rest_framework import generics
from .models import Code, Company, Panel, Groups, Groupresponse, Zones
from pult4db_archives.models import get_date_stamp, get_archive_model, Archive
from .serializers import MinCompanySerializer, MinPanelSerializer, ListCompanySerializer, DetailCompanySerializer, CompanyEventsSerializer, DetailGroupSerializer, ListGroupResponseSerializer

def stream_company(request):
  def generate():
    queryset = Company.objects.using(
      'pult4db'
      ).only(
      'company_id', 'companyname', 'address'
      ).exclude(
      company_id__startswith = '*'
      #).filter(
      #groups__panel__pult_id__exact=35
      ).distinct()
    queryset = queryset.iterator()
    for company in queryset:
      data = {
        'company_id' : company.company_id,
        'test' : Panel.objects.using('pult4db').get(panel_id = company.company_id.split('#', 1)[0]).testpanel,
        'disabled' : Panel.objects.using('pult4db').get(panel_id = company.company_id.split('#', 1)[0]).disabled, 
        'companyname' : company.companyname, 
        'address' : company.address,
      }
      json_line = json.dumps(data, ensure_ascii=False)
      yield json_line + '\n'
  response = StreamingHttpResponse(generate(), content_type="application/jsonl; charset=utf-8")
  return response

def stream_events(request, company_id):
  start_date = datetime.date(
    int(request.GET["start_date"].split('-',3)[0]), 
    int(request.GET["start_date"].split('-',3)[1]), 
    int(request.GET["start_date"].split('-',3)[2])
    )
  end_date = datetime.date(
    int(request.GET["end_date"].split('-',3)[0]), 
    int(request.GET["end_date"].split('-',3)[1]), 
    int(request.GET["end_date"].split('-',3)[2])
    )
  def get_typecode(codes, code, codegroup):
    try:
      typecode = codes.get(code=code, codegroup=codegroup).message
      return typecode
    except:
      return ''
  
  def get_message(zones, code, zone, group_field):
    try:
      message = zones.get(zone=zone, group_field=group_field).message
      if str(code)[:2] != "E1":
        message = ''
      return message
    except:
      return ''
    
  def generate():
    date = start_date.replace(day=1)
    codes = Code.objects.using('pult4db').all()
    zones = Zones.objects.using('pult4db').filter(panel=company_id.split('&',1)[0]).distinct()
    events = Archive.objects.none()
    while date <= end_date.replace(day=1):
      Events = get_archive_model(get_date_stamp(str(date)))
      events = events.union(
        Events.objects.using(
          'archives'
          ).filter(
          panel_id=company_id.split('&',1)[0]
          ).filter(
          date_key__gte=int(str(start_date).replace('-',''))
          ).filter(
          date_key__lte=int(str(end_date).replace('-',''))
          )
        )
      date=date + relativedelta(months=1)
    events = events.order_by('-event_id').iterator()
    for event in events:
      data = {
        'event_id': event.event_id,
        'line': event.line,
        'code': event.code,
        'typecode': get_typecode(codes, event.code, event.codegroup),
        'panel_id': event.panel_id,
        'group_field': event.group_field,
        'zone': event.zone,
        'timeevent': str(event.timeevent),
        'message': get_message(zones, event.code, event.zone, event.group_field),
        'result_text': event.result_text,
      }
      json_line = json.dumps(data, ensure_ascii=False)
      yield json_line + '\n'
  response = StreamingHttpResponse(generate(), content_type="application/jsonl; charset=utf-8")
  return response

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

class DetailCompanyEvents(DetailCompany):
  serializer_class = CompanyEventsSerializer
  
  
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
