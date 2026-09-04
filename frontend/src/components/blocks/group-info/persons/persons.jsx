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
        <span>e@mail</span>
        <span>Примечание</span>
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
                        person.responsibleslist.phones.map(
                          (phone, index) => (
                            <StyledPhone key={index}>
                              <span>{phone.type}</span>
                              <span>{phone.phoneno}</span>
                            </StyledPhone>
                          )
                        )
                      }
                    </StyledList>
                    <span>{person.responsibleslist.email}</span>
                    <span>{person.description}</span>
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