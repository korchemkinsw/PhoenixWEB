import React, {useRef, useState, useEffect} from "react";
import { StyledWrapper, StyledGroups, StyledGroupsTitle, StyledGroupsList, StyledGroupsItem } from "./styles";

export default function Groups({card, current, setCurrent}) {
  //const [current, setCurrent] = useState(card.groups.length ? card.groups[0]:{})
  const [height, setHeight] = useState(0)
  const listRef = useRef(null)
  useEffect(() => {
    if (listRef.current) {
      setHeight(listRef.current.offsetHeight)
    }
  },[])
  !current && setCurrent(card.groups[0])
  return (
    <StyledGroups ref={listRef} style={{display: 'block', width: '100%', height: '100%'}}>
      <StyledGroupsTitle>ГРУППЫ:</StyledGroupsTitle>
      <StyledGroupsList style={{height: `${height-66}px`}}>
        {
          current && card.groups && card.groups.length && card.groups.map((item, index) => (
            <StyledGroupsItem 
              key={`${card.panel.panel_id}-${item.group_field}`} 
              className={item.group_field == current.group_field ? "current":""}
              onClick={
                () => {
                  setCurrent(item)
                }
              }
            >
              <span className={item.disabled ? "disabled" : "act"}></span>
              <span>{item.group_field}</span>
              <span>{item.message}</span>
            </StyledGroupsItem>
          ))
        }
      </StyledGroupsList>
    </StyledGroups>
  )
}