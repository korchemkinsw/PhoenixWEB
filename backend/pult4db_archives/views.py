import datetime
from django.db import connections
from rest_framework import generics
from .models import  get_archive_model, Archive
from .serializers import EventsListSerializer

class ListEvents(generics.ListAPIView):
  serializer_class = EventsListSerializer

  def get_queryset(self):
    all_table_names = connections['archives'].introspection.table_names()
    table_names = [table_name for table_name in all_table_names if table_name.startswith('archive')]
    panel = self.request.query_params.get('panel')
    start_date = datetime.date(
      int(self.request.query_params.get('start_date').split('-',3)[0]), 
      int(self.request.query_params.get('start_date').split('-',3)[1]), 
      int(self.request.query_params.get('start_date').split('-',3)[2])
    )
    end_date = datetime.date(
      int(self.request.query_params.get('end_date').split('-',3)[0]), 
      int(self.request.query_params.get('end_date').split('-',3)[1]), 
      int(self.request.query_params.get('end_date').split('-',3)[2])
    )
    date = start_date.replace(day=1)
    events = Archive.objects.none()
    for table_name in reversed(table_names):
      try:
        Events = get_archive_model(table_name)
        events = events.union(
          Events.objects.using(
            'archives'
            ).filter(
            panel_id=panel
            ).filter(
            date_key__gte=int(str(start_date).replace('-',''))
            ).filter(
            date_key__lte=int(str(end_date).replace('-',''))
            )
          )
      except:
        return events
    return events#.order_by('-event_id')
  