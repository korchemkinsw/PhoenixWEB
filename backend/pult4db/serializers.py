import os.path
from rest_framework import serializers
from .models import (
  Central, Company, Engineers, GroupresponseGroup, 
  Groupresponse, Groups, Panel, Pults, Responsibleemail, 
  Responsibletel, Responsibleteldescription,
  Responsibles, Responsibleslist, Responsibleslist, Zones
  )
from phoenix.settings import IMAGE_PATCH

class PanelListSerializer(serializers.ModelSerializer):
  class Meta:
    model = Panel
    fields = ('panel_id', 'disabled', 'testpanel')

class CentralSerializer(serializers.ModelSerializer):
  device = serializers.StringRelatedField(read_only=True)
  lasttest = serializers.SerializerMethodField()
  
  def get_lasttest(self, obj):
    return str(obj.lasttest)
  
  class Meta:
    model = Central
    fields = ('central_id', 'device', 'phonenumber', 'lasttest')

class PanelDetalSerializer(serializers.ModelSerializer):
  area = serializers.StringRelatedField(read_only=True)
  engineer = serializers.SerializerMethodField()
  master = serializers.StringRelatedField(read_only=True)
  installer = serializers.StringRelatedField(read_only=True)
  pult = serializers.SerializerMethodField()
  photos = serializers.SerializerMethodField()
  central = serializers.SerializerMethodField()

  def get_engineer(self, obj):
    if obj.engineer_id:
      try:
        engineer = Engineers.objects.using('pult4db').get(engineer_id = obj.engineer_id)
        return engineer.engineer_name
      except:
        return ''
    return ''

  def get_pult(self, obj):
    if obj.pult_id:
      try:
        pult = Pults.objects.using('pult4db').get(id = obj.pult_id)
        return pult.pult_name
      except:
        return ''
    return ''
  
  def get_photos(self, obj):
    photos = []
    for i in range(1,10):
      if os.path.isfile(f'{IMAGE_PATCH}/Photos/{obj.panel_id}_f{i}.jpg'):
        path = {'url': f'/Photos/{obj.panel_id}_f{i}.jpg'}
        photos.append(path)
    return photos
  
  def get_central(self, obj):
    try:
      central = Central.objects.using('pult4db').get(panel = obj)
      return CentralSerializer(central).data
    except:
      return ''
  
  class Meta:
    model = Panel
    fields = ('panel_id', 'password_field', 'createdate', 'remarks', 
              'datelastchange', 'engineer', 'area', 'additionaltechnicalinformation', 
              'master', 'installer', 'latitude', 'longtitude', 'pult', 'photos', 'central')

class CompanySerializer(serializers.ModelSerializer):
  class Meta:
    model = Company
    fields = ('company_id','companyname', 'address')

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

class ZoneSerializer(serializers.ModelSerializer):
  class Meta:
    model = Zones
    fields = ('zone', 'message')

class ResponsibleTelSerializer(serializers.ModelSerializer):
  typetel = serializers.StringRelatedField(read_only=True)

  class Meta:
    model = Responsibletel
    fields = ('typetel', 'phoneno')

class ResponsibleListSerializer(serializers.ModelSerializer):
  email = serializers.SerializerMethodField()
  
  def get_email(self, obj):
    try:
      email = Responsibleemail.objects.using('pult4db').get(responsibleslist = obj).emailaddr
      return email
    except:
      return ''
  
  class Meta:
    model = Responsibleslist
    fields = ('responsible_name', 'responsible_address', 'email')

class ResponsibleteldescriptionSerializer(serializers.ModelSerializer):
  responsibletel = ResponsibleTelSerializer()
  class Meta:
    model = Responsibleteldescription
    fields = ('responsibletel', 'description')

class ResponsiblesSerializer(serializers.ModelSerializer):
  responsibleslist = ResponsibleListSerializer()
  description = serializers.SerializerMethodField()
  
  def get_description(self, obj):
    try:
      queryset =  Responsibleteldescription.objects.using('pult4db').filter(responsible = obj)
      return ResponsibleteldescriptionSerializer(queryset, many = True).data
    except:
      return ''

  class Meta:
    model = Responsibles
    fields = ('responsible_number', 'responsibleslist', 'description')

class GroupsListSerializer(serializers.ModelSerializer):
  #groupresponse = serializers.SerializerMethodField()
  #zones = serializers.SerializerMethodField()
  #responsibles = serializers.SerializerMethodField()
  #pictures = serializers.SerializerMethodField()
  '''
  def get_groupresponse(self, obj):
    groupresponse = GroupresponseGroup.objects.using('pult4db').filter(panel_id = obj.panel_id).filter(group_field = obj.group_field)
    return GroupresponseGroupSerializer(groupresponse, many=True).data
  
  def get_zones(self, obj):
    zones = Zones.objects.using('pult4db').filter(panel = obj.panel_id, group_field = obj.group_field)
    return ZoneSerializer(zones, many=True).data
  
  def get_responsibles(self, obj):
    responsibles = Responsibles.objects.using('pult4db').filter(panel_id = obj.panel_id).filter(group_field = obj.group_field)
    return ResponsiblesSerializer(responsibles, many=True).data

  def get_pictures(self, obj):
    pictures = []
    panel = obj.panel_id
    for char in "abcdefghi":
      if os.path.isfile(f'{IMAGE_PATCH}/Pictures/{panel}_{obj.group_field}_{char}.jpg'):
        path = {'url': f'/Pictures/{panel}_{obj.group_field}_{char}.jpg'}
        pictures.append(path)
    return pictures
  '''
  class Meta:
    model = Groups
    fields = ('group_field', 'message', 'disabled', 'isopen', 'operatorprompt')#, 'groupresponse', 'zones', 'responsibles', 'pictures'

class GroupPicturesSerialiser(serializers.ModelSerializer):
  pictures = serializers.SerializerMethodField()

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
    fields = ('group_field', 'pictures')

class CompanyDetalSerializer(serializers.ModelSerializer):
  panel = serializers.SerializerMethodField()
  groups = serializers.SerializerMethodField()

  def get_panel(self, obj):
    try:
      panel = Panel.objects.using('pult4db').get(panel_id = obj.company_id.split('#',1)[0])
    except:
      panel = None
    return PanelDetalSerializer(panel, read_only = True).data
  
  def get_groups(self, obj):
    groups = Groups.objects.using('pult4db').filter(company_id = obj)
    return GroupsListSerializer(groups, many=True).data
  
  class Meta:
    model = Company
    fields = ('panel','companyname', 'address', 'telephones', 'director', 'director2', 'memo', 'groups')
  