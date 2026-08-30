import React, {useState, useEffect} from "react";
import { StyledWrapper, StyledGroups, StyledGroupsTitle, StyledGroupsList, StyledGroupsItem } from "./styles";
import GroupInfo from "/src/components/blocks/group-info/group-info";
import api from "/src/api";

export default function Groups({card}) {
  const [current, setCurrent] = useState(card.groups.length ? card.groups[0].group_field:"")
  const start = card.company_id.split('#',1)[0] + '&' + current
  const [group, setGroup] = useState("")
  const [error, setError] = useState(null);
  useEffect(() => {card.groups && card.groups.length && api.getDetailGroup(setGroup, setError, start)},[])
  
  return (
    <StyledWrapper>
      <StyledGroups>
        <StyledGroupsTitle>ГРУППЫ:</StyledGroupsTitle>
        <StyledGroupsList>
          {
            card.groups && card.groups.length && card.groups.map((item, index) => (
              <StyledGroupsItem 
                key={index} 
                className={item.group_field == group.group_field ? "current":""}
                onClick={
                  () => {
                    const group_id = card.company_id.split('#',1)[0] + '&' + item.group_field
                    api.getDetailGroup(setGroup, setError, group_id)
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
      <GroupInfo card={card} currentGroup={group}/>
    </StyledWrapper>
  )
}