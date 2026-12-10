import React, {useState, useEffect} from "react";
import Button from "/src/components/ui/button/button"
import Groups from "/src/components/blocks/groups/groups";
import SysInfo from "/src/components/blocks/sysinfo/sysinfo";
import Card from "/src/components/blocks/card/card";
import Device from "/src/components/blocks/device/device";
import Response from "/src/components/blocks/response/response";
import Zones from "/src/components/blocks/zones/zones";
import Persons from "/src/components/blocks/persons/persons";
import Images from "/src/components/blocks/images/images";
import EventsCompanyList from "/src/components/blocks/events/events";
import { 
  StyledWrapper, StyledButtonWrap, StyledCardWrap, 
  StyledGroupsWrap, StyledGroupWrap, StyledMenu, StyledItem
} from "./styles";
import api from "/src/api";

export default function ObjectInfo({company_id, setCompany}) {
  const [card, setCard] = useState()
  const [currentGroup, setCurrentGroup] = useState()
  const [error, setError] = useState(null);
  const [item, setItem] = useState("card")
  const [groupResponse, setGroupResponse] = useState([])
  const [zones, setZones] = useState([])
  const [responsibles, setResponsibles] = useState([])
  const [pictures, setPictures] = useState([])

  useEffect(() => {api.getDetailCompany(setCard, setError, company_id.replace('#','-'))},[])
  useEffect(() => {
    switch(item) {
      case "response":
        currentGroup && api.getGroupResponse(setGroupResponse, setError, `?panel=${card.panel.panel_id}&group=${currentGroup.group_field}`)
      case "zones":
        currentGroup && api.getZones(setZones, setError, `?panel=${card.panel.panel_id}&group=${currentGroup.group_field}`)
      case "persons":
        currentGroup && api.getResponsibles(setResponsibles, setError, `?panel=${card.panel.panel_id}&group=${currentGroup.group_field}`)
      case "pictures":
        currentGroup && api.getPictures(setPictures, setError, `${card.panel.panel_id}-${currentGroup.group_field}`)
    }
  }, [item, currentGroup])
  return(
    <StyledWrapper>
      <StyledButtonWrap>
        <Button onClick={() => setCompany("")} styleButton ="close" />
      </StyledButtonWrap>
      {card ?
        <StyledCardWrap>    
          <StyledGroupsWrap>
            {card && <Groups card={card} current={currentGroup} setCurrent={setCurrentGroup}/>}
          </StyledGroupsWrap>
          <StyledGroupWrap>
            <StyledMenu>
              <StyledItem className={item==="card" ? "active":""} onClick={()=>setItem("card")}><span />Карточка</StyledItem>
              <StyledItem className={item==="device" ? "active":""} onClick={()=>setItem("device")}><span />Оборудование</StyledItem>
              <StyledItem className={item==="response" ? "active":""} onClick={()=>setItem("response")}><span />Реагирование</StyledItem>
              <StyledItem className={item==="zones" ? "active":""} onClick={()=>setItem("zones")}><span />Шлейфы</StyledItem>
              <StyledItem className={item==="persons" ? "active":""} onClick={()=>setItem("persons")}><span />Ответственные</StyledItem>
              <StyledItem className={item==="pictures" ? "active":""} onClick={()=>setItem("pictures")}><span />Схемы</StyledItem>
              <StyledItem className={item==="photos" ? "active":""} onClick={()=>setItem("photos")}><span />Фото</StyledItem>
              <StyledItem className={item==="events" ? "active":""} onClick={()=>setItem("events")}><span />События</StyledItem>
              <StyledItem />
            </StyledMenu>
            { item==="card" && <Card card={card} /> }
            { 
              card.panel.central && item==="device" && 
              <Device central={card.panel.central} additionalinfo={card.panel.additionaltechnicalinformation} /> 
            }
            { 
              groupResponse && item==="response" && 
              <Response groupresponse={groupResponse} operatorprompt={currentGroup.operatorprompt} /> 
            }
            { 
              zones && item==="zones" && 
              <Zones zones={zones} /> 
            }
            { 
              responsibles && item==="persons" && 
              <Persons persons={responsibles} /> 
            }
            { 
              pictures && pictures.pictures && item==="pictures" &&
              <Images images={pictures.pictures} big={true} /> 
            }
            { 
              card.panel.photos && item==="photos" && 
              <Images images={card.panel.photos} big={true} /> 
            }
            {
              item==="events" &&
              <EventsCompanyList company_id={card.panel.panel_id} />
            }
          </StyledGroupWrap>
        </StyledCardWrap> :
        <SysInfo message='Load...' />
      }
    </StyledWrapper>
  )
}