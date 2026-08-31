import os.path
import datetime
from dateutil.relativedelta import relativedelta
from rest_framework import serializers
from .models import (
  Areas, Central, Code, Company, Engineers, 
  GroupresponseGroup, Groupresponse, Groups, 
  Installers, Masters, Panel, Pults, 
  Responsibleemail, Responsibletel, Responsibleteldescription, Responsibletypetel, Responsibles, Responsibleslist, 
  Typedevices, Zones
  )
from pult4db_archives.models import get_date_stamp, get_archive_model
from pult4db_archives.serializers import EventsListSerializer
from phoenix.settings import IMAGE_PATCH

class MinCompanySerializer(serializers.ModelSerializer):
  class Meta:
    model = Company
    fields = ('company_id','companyname', 'address')

class MinPanelSerializer(serializers.ModelSerializer):
  class Meta:
    model = Panel
    fields = ('panel_id', 'disabled', 'testpanel')

class ListCompanySerializer(serializers.ModelSerializer):
  test = serializers.SerializerMethodField()
  disabled = serializers.SerializerMethodField()
  
  def get_test(self, obj):
    return Panel.objects.using('pult4db').get(panel_id = obj.company_id.split('#', 1)[0]).testpanel
  
  def get_disabled(self, obj):
    return Panel.objects.using('pult4db').get(panel_id = obj.company_id.split('#', 1)[0]).disabled

  class Meta:
    model = Company
    fields = ('company_id', 'test', 'disabled', 'companyname', 'address')

class GroupresponseGroupSerializer(serializers.ModelSerializer):
  responsegroup = serializers.SerializerMethodField()
  maingroup = serializers.SerializerMethodField()

  def get_responsegroup(self, obj):
    return Groupresponse.objects.using('pult4db').get(group_id = obj.group_id).description
  
  def get_maingroup(self, obj):
    if obj.maingroup:
      return 'Основная'
    return 'Резервная'
  
  class Meta:
    model = GroupresponseGroup
    fields = ('responsegroup', 'maingroup')

class GroupSerializer(serializers.ModelSerializer):
  class Meta:
    model = Groups
    fields = ('group_field', 'message', 'disabled')

class ResponsibleTelSerializer(serializers.ModelSerializer):
  type = serializers.SerializerMethodField()

  def get_type(self, obj):
    if obj.typetel:
      return Responsibletypetel.objects.using('pult4db').get(typetel_id = obj.typetel.typetel_id).typetel
    return ''
  
  class Meta:
    model = Responsibletel
    fields = ('type', 'phoneno')

class ResponsibleListSerializer(serializers.ModelSerializer):
  phones = serializers.SerializerMethodField()
  email = serializers.SerializerMethodField()

  def get_phones(self, obj):
    phones = Responsibletel.objects.using('pult4db').filter(responsibleslist = obj)
    return ResponsibleTelSerializer(phones, many=True).data
  
  def get_email(self, obj):
    try:
      email = Responsibleemail.objects.using('pult4db').get(responsibleslist = obj).emailaddr
      return email
    except:
      return ''
  
  class Meta:
    model = Responsibleslist
    fields = ('responsible_name', 'responsible_address', 'phones', 'email')

class ResponsiblesSerializer(serializers.ModelSerializer):
  responsibleslist = serializers.SerializerMethodField()
  description = serializers.SerializerMethodField()

  def get_responsibleslist(self, obj):
    try:
      responsiblelist = Responsibleslist.objects.using('pult4db').get(responsibleslist_id = obj.responsibleslist.responsibleslist_id)
      return ResponsibleListSerializer(responsiblelist).data
    except:
      return ''
  
  def get_description(self, obj):
    try:
      queryset = Responsibleteldescription.objects.using('pult4db').filter(responsible_id = obj.responsible_id)
      for item in queryset:
        if len(str(item.description)):
          return item.description
    except:
      return ''

  class Meta:
    model = Responsibles
    fields = ('responsible_number', 'responsibleslist', 'description')

class ZoneSerializer(serializers.ModelSerializer):
  class Meta:
    model = Zones
    fields = ('zone', 'message')

class DetailGroupSerializer(serializers.ModelSerializer):
  zones = serializers.SerializerMethodField()
  responsibles = serializers.SerializerMethodField()
  groupresponse = serializers.SerializerMethodField()
  pictures = serializers.SerializerMethodField()

  def get_groupresponse(self, obj):
    groupresponse = GroupresponseGroup.objects.using('pult4db').filter(panel_id = obj.panel_id).filter(group_field = obj.group_field)
    return GroupresponseGroupSerializer(groupresponse, many=True).data
  
  def get_responsibles(self, obj):
    responsibles = Responsibles.objects.using('pult4db').filter(panel_id = obj.panel_id).filter(group_field = obj.group_field)
    return ResponsiblesSerializer(responsibles, many=True).data

  def get_zones(self, obj):
    zones = Zones.objects.using('pult4db').filter(panel = obj.panel_id, group_field = obj.group_field)
    return ZoneSerializer(zones, many=True).data
  
  def get_pictures(self, obj):
    pictures = []
    panel = obj.panel_id
    for char in "abcdefghi":
      if os.path.isfile(f'{IMAGE_PATCH}/Pictures/{panel}_{obj.group_field}_{char}.jpg'):
        path = {'url': f'/Pictures/{panel}_{obj.group_field}_{char}.jpg'}
        pictures.append(path)
    return pictures

  class Meta:
    model = Groups
    fields = ('group_field', 'message', 'disabled', 'groupresponse', 'operatorprompt', 'responsibles', 'zones', 'pictures')

class PanelSerializer(serializers.ModelSerializer):
  area = serializers.SerializerMethodField()
  engineer = serializers.SerializerMethodField()
  master = serializers.SerializerMethodField()
  installer = serializers.SerializerMethodField()
  pult = serializers.SerializerMethodField()

  def get_area(self, obj):
    if obj.area_id:
      return Areas.objects.using('pult4db').get(area_id = obj.area_id).area_name
    return ''
  
  def get_engineer(self, obj):
    if obj.engineer_id:
      try:
        engineer = Engineers.objects.using('pult4db').get(engineer_id = obj.engineer_id)
        return engineer.engineer_name
      except:
        return ''
    return ''
  
  def get_master(self, obj):
    if obj.master_id:
      return Masters.objects.using('pult4db').get(master_id = obj.master_id).mastername
    return ''
  
  def get_installer(self, obj):
    if obj.installer_id:
      return Installers.objects.using('pult4db').get(installer_id = obj.installer_id).installername
    return ''
  
  def get_pult(self, obj):
    if obj.pult_id:
      try:
        pult = Pults.objects.using('pult4db').get(id = obj.pult_id)
        return pult.pult_name
      except:
        return ''
    return ''
  
  class Meta:
    model = Panel
    fields = (
      'createdate',
      'password_field',
      'remarks',
      'area',
      'engineer',
      'master',
      'installer',
      'pult',
      'additionaltechnicalinformation',
      'latitude',
      'longtitude'
    )

class CentralSerializer(serializers.ModelSerializer):
  device = serializers.SerializerMethodField()

  def get_device(self, obj):
    if obj.device:
      return Typedevices.objects.using('pult4db').get(device_id = obj.device.device_id).typedevice
    return ''
  
  class Meta:
    model = Central
    fields = ('central_id', 'device', 'phonenumber', 'lasttest')

class DetailCompanySerializer(serializers.ModelSerializer):
  groups = serializers.SerializerMethodField()
  panel = serializers.SerializerMethodField()
  central = serializers.SerializerMethodField()
  photos = serializers.SerializerMethodField()

  def get_groups(self, obj):
    groups = Groups.objects.using('pult4db').filter(company = obj.company_id)
    return GroupSerializer(groups, many=True).data

  def get_panel(self, obj):
    panel = Panel.objects.using('pult4db').get(panel_id = obj.company_id.split('#', 1)[0])
    return PanelSerializer(panel).data
  
  def get_central(self, obj):
    panel = Panel.objects.using('pult4db').get(panel_id = obj.company_id.split('#', 1)[0])
    try:
      central = Central.objects.using('pult4db').get(panel = panel)
      return CentralSerializer(central).data
    except:
      return ''
  
  def get_photos(self, obj):
    photos = []
    panel = obj.company_id.split('#', 1)[0]
    for i in range(1,10):
      if os.path.isfile(f'{IMAGE_PATCH}/Photos/{panel}_f{i}.jpg'):
        path = {'url': f'/Photos/{panel}_f{i}.jpg'}
        photos.append(path)
    return photos
  
  class Meta:
    model = Company
    fields = ('company_id', 'companyname', 'address', 'telephones', 'director', 'director2', 'groups', 'panel', 'central', 'photos')

class CompanyEventsSerializer(serializers.ModelSerializer):
  events = serializers.SerializerMethodField()

  def get_events(self, obj):
    end_date = self.context['request'].query_params.get('end_date')
    start_date = self.context['request'].query_params.get('start_date')
    end_stamp = get_date_stamp(end_date)
    start_stamp = get_date_stamp(start_date)
    Events = get_archive_model(end_stamp)
    events = Events.objects.using(
      'archives'
      ).filter(
      panel_id=obj.company_id.split('#',1)[0]
      ).filter(
      date_key__gte=int(start_date.replace('-',''))
      ).filter(
      date_key__lte=int(end_date.replace('-',''))
      )
    return EventsListSerializer(events, many=True).data

  class Meta:
    model = Company
    fields = ('company_id', 'events')

class AlertGroupSerializer(serializers.ModelSerializer):
  company_id = serializers.SerializerMethodField()
  companyname = serializers.SerializerMethodField()
  address = serializers.SerializerMethodField()
  latitude = serializers.SerializerMethodField()
  longtitude = serializers.SerializerMethodField()
  photos = serializers.SerializerMethodField()
  pictures = serializers.SerializerMethodField()

  def get_company_id(self,obj):
    return obj.company.company_id

  def get_companyname(self, obj):
    return obj.company.companyname
  
  def get_address(self, obj):
    return obj.company.address
  
  def get_latitude(self, obj):
    return obj.panel.latitude
  
  def get_longtitude(self, obj):
    return obj.panel.longtitude
  
  def get_photos(self, obj):
    photos = []
    panel = obj.company_id.split('#', 1)[0]
    for i in range(1,10):
      if os.path.isfile(f'{IMAGE_PATCH}/Photos/{panel}_f{i}.jpg'):
        path = {'url': f'/Photos/{panel}_f{i}.jpg'}
        photos.append(path)
    return photos
  
  def get_pictures(self, obj):
    pictures = []
    panel = obj.company_id.split('#', 1)[0]
    for char in "abcdefghi":
      if os.path.isfile(f'{IMAGE_PATCH}/Pictures/{panel}_{obj.group_field}_{char}.jpg'):
        path = {'url': f'/Pictures/{panel}_{obj.group_field}_{char}.jpg'}
        pictures.append(path)
    return pictures
  
  class Meta:
    model = Groups
    fields = ('company_id', 'group_field', 'companyname', 'address', 'latitude', 'longtitude', 'operatorprompt', 'photos', 'pictures')

class ListGroupResponseSerializer(serializers.ModelSerializer):
  company = serializers.SerializerMethodField()
  message = serializers.SerializerMethodField()
  event = serializers.SerializerMethodField()

  def get_company(self, obj):
    if obj.panel_id:
      group = Groups.objects.using('pult4db').get(panel = obj.panel_id, group_field = obj.group_field)
      return AlertGroupSerializer(group, read_only=True).data
    return {}
  
  def get_message(self, obj):
    if obj.group_field:
      groups = Groups.objects.using('pult4db').filter(panel = obj.panel_id, group_field = obj.group_field)
      if len(groups) > 0:
        return groups[0].message
    return ''
  
  def get_event(self, obj):
    date = datetime.date.today()
    date_stamp = get_date_stamp(str(date))
    Events = get_archive_model(date_stamp)
    event = Events.objects.using('archives').filter(event_id = obj.event_id).first()
    if event == None:
      date = date - relativedelta(months=1)
      date_stamp = get_date_stamp(str(date))
      Events = get_archive_model(date_stamp)
      event = Events.objects.using('archives').filter(event_id = obj.event_id).first()
    if event != None:
      codes = Code.objects.using('pult4db').filter(code = event.code) #filter(codegroup = 1).
      if (len(codes) != 0):
        code = codes[0].message
        zone = Zones.objects.using('pult4db').filter(panel = event.panel_id, group_field = event.group_field, zone = event.zone)
        if len(zone) > 0:
          zone = zone[0].message
        if str(codes[0].code)[:1] != 'E' or len(zone) < 2:
          return code
        return zone
    return ''
    
  class Meta:
    model = Groupresponse
    fields = ('group_id', 'description', 'status', 'panel_id', 'message', 'event', 'company')
  