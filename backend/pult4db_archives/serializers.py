from rest_framework import serializers
from .models import Archive
from pult4db.models import Code, Zones

class EventsListSerializer(serializers.ModelSerializer):
  timeevent = serializers.SerializerMethodField()
  typecode = serializers.SerializerMethodField()
  message = serializers.SerializerMethodField()

  def get_timeevent(self, obj):
    return str(obj.timeevent)

  def get_typecode(self, obj):
    try:
      typecode = Code.objects.using('pult4db').get(code=obj.code, codegroup=obj.codegroup).message
      return typecode
    except:
      return ''
  
  def get_message(self, obj):
    try:
      message = Zones.objects.using('pult4db').get(panel=obj.panel_id, zone=obj.zone, group_field=obj.group_field).message
      if str(obj.code)[:2] != "E1":
        message = ''
      return message
    except:
      return ''

  class Meta:
    model = Archive
    fields = ('event_id', 'line', 'code', 'typecode', 'panel_id', 'group_field', 'zone', 'timeevent', 'message', 'result_text')
