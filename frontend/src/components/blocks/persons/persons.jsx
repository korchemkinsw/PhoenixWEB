import React from "react";
import { StyledWrapper, StyledHead, StyledList, StyledPerson, StyledPhone } from "./styles";

export default function Persons({persons}) {
  return (
    <StyledWrapper>
      <StyledHead>
        <span>№</span>
        <span>Ф.И.О. ответственного лица</span>
        <span>Тип телефона</span>
        <span>Номер телефона</span>
        <span>Примечание</span>
        <span>e@mail</span>
        <span>Адрес</span>
      </StyledHead>
      {
        persons.length ? 
          <StyledList className="person">
            {
              persons.sort((a, b) => a.responsible_number - b.responsible_number).map(
                (person, index) => (
                  <StyledPerson key={index}>
                    <span>{person.responsible_number}</span>
                    <span>{person.responsibleslist.responsible_name}</span>
                    <StyledList>
                      {
                        person.description && person.description.length && person.description.map((item, index) => (
                          <StyledPhone key={index}>
                            <span>{item.responsibletel.typetel}</span>
                            <span>{item.responsibletel.phoneno}</span>
                            <span>{item.description}</span>
                          </StyledPhone>
                        ))
                        
                      }
                    </StyledList>
                    <span>{person.responsibleslist.email}</span>
                    <span>{person.responsibleslist.responsible_address}</span>
                  </StyledPerson>
                )
              )
            }
          </StyledList>:
          <div />
      }
    </StyledWrapper>
  )
}