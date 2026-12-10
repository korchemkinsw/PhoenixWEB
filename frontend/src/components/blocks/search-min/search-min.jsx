import React, { useState, useEffect } from "react";
import Button from "/src/components/ui/button/button"
import { StyledSearch, StyledButtonWrapper } from "./styles";

export default function SearchForm ({find, setFind, indexStart, setStart}) {
  const [findQ, setFindQ] = useState("")
  const handleChange = (event) => {
    setFindQ(event.target.value)
  }
  useEffect(() => {setFindQ(find)},[find])
  useEffect(() => {setStart(0)},[find])
  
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
              findQ === find ? setFind(""):setFind(findQ)
              }
            }
          styleButton = {findQ === "" ? "default":findQ === find ? "erase":"search"}
          />
      </StyledButtonWrapper>
    </StyledSearch>
  )
}