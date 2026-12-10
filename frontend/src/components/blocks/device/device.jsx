import React from "react";
import { StyledWrapper, StyledItem, StyledAdditional } from "./styles";

export default function Device ({central, additionalinfo}) {

  const date = central.lasttest !== "None" ? central.lasttest.split(' ',2)[0] : ' - - - '
  const time = central.lasttest !== "None" ? central.lasttest.split(' ',2)[1].split('.',1)[0] : ' : '
  return (
    <StyledWrapper>
      <StyledItem><span>Передаваемый номер:</span>{central.central_id}</StyledItem>
      <StyledItem><span>Тип ППК:</span>{central.device}</StyledItem>
      <StyledItem><span>Номер телефона:</span>{central.phonenumber}</StyledItem>
      <StyledItem><span>Последний тест: </span>{date.split('-',3)[2]}.{date.split('-',3)[1]}.{date.split('-',3)[0]}  {time}</StyledItem>
      <StyledAdditional><span>Дополнительная техническая информация:</span>{additionalinfo}</StyledAdditional>
    </StyledWrapper>
  )
}