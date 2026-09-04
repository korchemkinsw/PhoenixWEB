import React, {useState, useEffect} from "react";
import Header from "/src/components/layouts/header/header";
import Footer from "/src/components/layouts/foorer/footer.jsx"
import ObjctsInfoPage from "/src/components/pages/objects-info-page/objects-info";
import { StyledWrapper, StyledCounter } from "./styles";
import api from "/src/api";

export default function ObjctsInfoLayer() {
  const [error, setError] = useState(null);
  const [panels, setPanels] = useState([]);
  const [companyList, setList] = useState([]);

  useEffect(() => {api.getCompanyList(setList, setPanels, setError, '/')}, [])
  
  return (
    <StyledWrapper>
      <Header />
      <ObjctsInfoPage companyList={companyList} panels={panels} />
      <StyledCounter>объектов: {companyList.length} / панелей: {panels.length}</StyledCounter>
      <Footer />
    </StyledWrapper>
  )
}