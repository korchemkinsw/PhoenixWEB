import datetime
from dateutil.relativedelta import relativedelta
from rest_framework import generics
from .models import  get_date_stamp, get_archive_model, Archive
from .serializers import EventsListSerializer

class ListEvents(generics.ListAPIView):
  serializer_class = EventsListSerializer

  def get_queryset(self):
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
    while date <= end_date.replace(day=1):
      try:
        Events = get_archive_model(get_date_stamp(str(date)))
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
        date=date + relativedelta(months=1)
      except:
        return events
    return events#.order_by('-event_id')
  