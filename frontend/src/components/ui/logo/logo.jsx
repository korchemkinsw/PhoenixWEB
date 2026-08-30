import React from "react";
import { ReactComponent } from "/src/assets/security_shield.svg";
import { StyledLink } from "./styles";

export default function Logo() {
  return (
    <StyledLink to="/">
      <ReactComponent />
      МирТрудМай!
    </StyledLink>
  )
}