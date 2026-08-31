import React, {useState, useEffect} from "react";
import WindowList from "/src/components/blocks/company-window-list/window-list";
import ObjectInfo from "/src/components/blocks/object-info/object-info";
import { StyledWrapper } from "./styles";

export default function ObjctsInfoPage({companyList, panels}) {

  const [company, setCompany] = useState("");
 
  return (
    <StyledWrapper>
      {panels && panels.length && <WindowList companyList={companyList} panels={panels} company={company} setCompany={setCompany} />}
      {company && company.length && <ObjectInfo company = {company} setCompany = {setCompany} />}
    </StyledWrapper>
  )
}