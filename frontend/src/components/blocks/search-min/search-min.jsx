import React, {useState } from "react";
import Button from "/src/components/ui/button/button"
import { StyledSearch, StyledButtonWrapper } from "./styles";

export default function SearchForm ({find, setFind}) {
  const [findQ, setFindQ] = useState("")
  const handleChange = (event) => {
    setFindQ(event.target.value)
  }
  
  return (
    <StyledSearch>
      <label>
        <span>Поиск</span>
        <input 
          type="search" 
          placeholder="Часть номера объекта, названия или адреса" 
          name="find_str"
          value={findQ}
          onChange={handleChange} 
        />
      </label>
      <StyledButtonWrapper>
        <Button 
          onClick={
            () => {
              findQ === find && setFindQ("")
              setFind(findQ)
              }
            }
          />
      </StyledButtonWrapper>
    </StyledSearch>
  )
}