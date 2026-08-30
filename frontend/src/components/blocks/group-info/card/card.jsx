import React from "react";
import { StyledWrapper, StyledItem } from "./styles";

export default function Card({card}) {
  const createdate = card.panel.createdate.split('T',1)[0]
  return (
    <StyledWrapper>
      <StyledItem><span>Объекта №: </span>{card.company_id.split('#',1)[0]}</StyledItem>
      <StyledItem><span>Район: </span>{card.panel.area}</StyledItem>
      <StyledItem><span>Мастер: </span>{card.panel.master}</StyledItem>
      <StyledItem><span>Пароль: </span>{card.panel.password_field}</StyledItem>
      <StyledItem><span>Техник: </span>{card.panel.engineer}</StyledItem>
      <StyledItem><span>Монтажник: </span>{card.panel.installer}</StyledItem>
      <StyledItem><span>Создан: </span>{createdate.split('-',3)[2]}.{createdate.split('-',3)[1]}.{createdate.split('-',3)[0]}</StyledItem>
      <StyledItem><span>Тип сигнализации: </span>{card.panel.remarks}</StyledItem>
      <StyledItem><span>Пульт: </span>{card.panel.pult}</StyledItem>
      <StyledItem><span>Название: </span>{card.companyname}</StyledItem>
      <StyledItem><span>Адрес: </span>{card.address}</StyledItem>
      <StyledItem><span>Телефоны: </span>{card.telephones}</StyledItem>
      <StyledItem><span>Директор: </span>{card.director}</StyledItem>
      <StyledItem><span>Ответственный: </span>{card.director2}</StyledItem>
      <StyledItem><span>GPS: </span>{card.panel.latitude} {card.panel.longtitude}</StyledItem>
    </StyledWrapper>
  )
}