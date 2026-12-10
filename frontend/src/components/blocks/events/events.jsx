import React, {useState, useEffect} from "react";
import EventsList from "./list/events-list";
import Button from "/src/components/ui/button/button";
import SysInfo from "/src/components/blocks/sysinfo/sysinfo";
import { StyledWrapper, StyledForm, StyledButtonWrapper } from "./styles";
import api from "/src/api";

export default function EventsCompanyList({company_id}) {
  const currentDate = new Date()
  const endDate = `${currentDate.toLocaleDateString().split('.',3)[2]}-${currentDate.toLocaleDateString().split('.',3)[1]}-${currentDate.toLocaleDateString().split('.',3)[0]}`
  currentDate.setFullYear(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate()-2)
  const startDate = `${currentDate.toLocaleDateString().split('.',3)[2]}-${currentDate.toLocaleDateString().split('.',3)[1]}-${currentDate.toLocaleDateString().split('.',3)[0]}`
  const [start, setStart] = useState(startDate)
  const [end, setEnd] = useState(endDate)
  const changeStart = (event) => {
    setStart(event.target.value)
  }
  const changeEnd = (event) => {
    setEnd(event.target.value)
  }
  const [events, setEvents] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {api.getEventsCompany(setEvents, setError, setLoading, `?panel=${company_id.split('&',1)[0]}&start_date=${start}&end_date=${end}`)},[])
  
  return (
    <StyledWrapper>
      <StyledForm>
        <label>
          <span>События по обьекту с </span>
          <input type="date" value={start} onChange={changeStart}></input>
        </label>
        <label>
          <span> по </span>
          <input type="date" value={end} onChange={changeEnd}></input>
        </label>
        <StyledButtonWrapper>
          <Button styleButton = "search" onClick={() => {
            setLoading(true)
            api.getEventsCompany(setEvents, setError, setLoading, `?panel=${company_id.split('&',1)[0]}&start_date=${start}&end_date=${end}`)
          }} />
        </StyledButtonWrapper>
      </StyledForm>
      {events && events.length ? <EventsList data={events} /> : loading && <SysInfo message='Load...' />}
    </StyledWrapper>
  )
}
