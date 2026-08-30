import React, {useState, useEffect} from "react";
import Button from "/src/components/ui/button/button"
import { StyledWrapper, StyledButtonWrap } from "./styles";
import api from "/src/api";

export default function ObjectInfo({company, setCompany}) {
  [card, setCard] = useState({})
  const [error, setError] = useState(null);
  useEffect(() => {api.getDetailCompany(setCard, setError, company)},[])
  console.log(card)
  return(
    <StyledWrapper>
      <StyledButtonWrap>
        <Button onClick={() => setCompany("")} />
      </StyledButtonWrap>
    </StyledWrapper>
  )
}