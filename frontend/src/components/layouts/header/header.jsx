import React from "react";
import { HeaderPage } from "./styles";
import Logo from "/src/components/ui/logo/logo";

export default function Header({...props}){
  return (
    <HeaderPage {...props}>
      <Logo  {...props}/>
    </HeaderPage>
  )
}