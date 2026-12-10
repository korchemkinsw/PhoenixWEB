import React from "react";
import { StyledWrapper, StyledItem } from "./styles";

export default function Response({groupresponse, operatorprompt}) {
  return (
    <StyledWrapper>
      <StyledItem>
        <span>Группы реагирования:</span>
        {groupresponse && groupresponse.length ? 
          <ul>
            {
              groupresponse.map((group, index) => (
                <li key={index}>
                  <span>{group.maingroup}:</span>
                  <span>{group.responsegroup}</span>
                </li>
              ))
            }
          </ul>:
          <div />
        }
      </StyledItem>
      <StyledItem>
        <span>Инструкция по реагированию для оператора:</span>
        <textarea value={operatorprompt} readOnly />
      </StyledItem>
    </StyledWrapper>
  )
}
