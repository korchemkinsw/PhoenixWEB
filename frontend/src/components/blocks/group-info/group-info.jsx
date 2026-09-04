import React, {useState, useEffect} from "react";
import Card from "./card/card";
import Device from "./device/device";
import Response from "./response/response";
import Zones from "./zones/zones";
import Persons from "./persons/persons";
import Images from "/src/components/blocks/images/images";
import EventsCompanyList from "./events/events";
import { StyledWrapper, StyledMenu, StyledItem } from "./styles";

export default function GroupInfo ({card, currentGroup}) {
  const [item, setItem] = useState("card")
  
  return (
    <StyledWrapper>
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
      { card.central && item==="device" && <Device central={card.central} additionalinfo={card.panel.additionaltechnicalinformation} /> }
      { 
        currentGroup.groupresponse && item==="response" && 
        <Response groupresponse={currentGroup.groupresponse} operatorprompt={currentGroup.operatorprompt} /> 
      }
      { 
        currentGroup.zones && item==="zones" && 
        <Zones zones={currentGroup.zones} /> 
      }
      { 
        currentGroup.responsibles && item==="persons" && 
        <Persons persons={currentGroup.responsibles} /> 
      }
      { 
        currentGroup.pictures && item==="pictures" && 
        <Images images={currentGroup.pictures} big={true} /> 
      }
      { 
        card.photos && item==="photos" && 
        <Images images={card.photos} big={true} /> 
      }
      {
        item==="events" &&
        <EventsCompanyList company_id={card.company_id.replace('#','&')} />
      }
    </StyledWrapper>
  )
}