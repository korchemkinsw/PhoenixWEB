import React, {useState, useEffect} from "react";
import Header from "/src/components/layouts/header/header";
import Footer from "/src/components/layouts/foorer/footer.jsx"
import SysInfo from "/src/components/blocks/sysinfo/sysinfo";
import ObjectsList from "/src/components/blocks/objects-list/objects";
import ObjectInfo from "/src/components/blocks/object-info/object-info";
import { StyledWrapper } from "./styles";
import api from "/src/api";

export default function ObjctsInfoPage() {
  const [current_id, setCurrent] = useState("");
  const [error, setError] = useState(null);
  const [panels, setPanels] = useState([]);
  const [companyList, setList] = useState([]);

  useEffect(() => {api.getCompanyList(setList, setPanels, setError, '/')}, [])

  return (
    <StyledWrapper>
      <Header />
      {
        !companyList.length ? <SysInfo message='Load...' /> :
        current_id && current_id.length ? <ObjectInfo company_id = {current_id} setCompany = {setCurrent} />:
        <ObjectsList companyList={companyList} panels={panels} setCompany={setCurrent}/>
      }
      <Footer />
    </StyledWrapper>
  )
}