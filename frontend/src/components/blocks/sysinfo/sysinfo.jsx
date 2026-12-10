import React from "react";
import { StyledWrapper, StyledMessage } from "./styles";

export default function SysInfo({message}) {
  return (
    <StyledWrapper>
      <StyledMessage>{message}</StyledMessage>
    </StyledWrapper>
  )
}