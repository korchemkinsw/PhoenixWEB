import React, {useState, useEffect} from "react";
import WindowList from "/src/components/blocks/company-window-list/window-list";
import ObjectInfo from "/src/components/blocks/object-info/object-info";
import { StyledWrapper } from "./styles";

export default function ObjctsInfoPage({companyList}) {

  const [company, setCompany] = useState("");
 
  return (
    <StyledWrapper>
      <WindowList companyList={companyList} company={company} setCompany={setCompany} />
      {company && company.length && <ObjectInfo company = {company} setCompany = {setCompany} />}
    </StyledWrapper>
  )
}