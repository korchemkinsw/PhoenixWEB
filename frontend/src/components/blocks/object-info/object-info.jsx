import React, {useState, useEffect} from "react";
import Button from "/src/components/ui/button/button"
import Groups from "../groups/groups";
import { StyledWrapper, StyledButtonWrap, StyledCardWrap} from "./styles";
import api from "/src/api";

export default function ObjectInfo({company, setCompany}) {
  const [card, setCard] = useState()
  const [error, setError] = useState(null);
  useEffect(() => {api.getDetailCompany(setCard, setError, company.replace('#','&'))},[])
  return(
    <StyledWrapper>
      <StyledButtonWrap>
        <Button onClick={() => setCompany("")} styleButton ="close" />
      </StyledButtonWrap>
      {
        card && 
        <StyledCardWrap>
          <Groups card={card} />
        </StyledCardWrap>
      }
    </StyledWrapper>
  )
}