import styled from "styled-components";

export const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: auto auto auto;
  grid-template-rows:  30px 30px 30px 30px 30px 30px 30px 30px 30px 30px;
  grid-template-areas: "company_id area master"
                       "password engineer installer"
                       "createdate createdate createdate"
                       "remarks pult pult"
                       "companyname companyname companyname"
                       "address address address"
                       "telephones telephones telephones"
                       "director director director"
                       "director2 director2 director2"
                       "gps none none";
  div:nth-child(1) {
    grid-area: company_id;
  }
  div:nth-child(2) {
    grid-area: area;
  }
  div:nth-child(3) {
    grid-area: master;
  }
  div:nth-child(4) {
    grid-area: password;
  }
  div:nth-child(5) {
    grid-area: engineer;
  }
  div:nth-child(6) {
    grid-area: installer;
  }
  div:nth-child(7) {
    grid-area: createdate;
  }
  div:nth-child(8) {
    grid-area: remarks;
  }
  div:nth-child(9) {
    grid-area: pult;
  }
  div:nth-child(10) {
    grid-area: companyname;
  }
  div:nth-child(11) {
    grid-area: address;
  }
  div:nth-child(12) {
    grid-area: telephones;
  }
  div:nth-child(13) {
    grid-area: director;
  }
  div:nth-child(14) {
    grid-area: director2;
  }
  div:nth-child(15) {
    grid-area: gps;
  }
  `

export const StyledItem = styled.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 10px;
  font-size: 18px;
  overflow: hidden;
  span {
    width: 155px;
    display: flex;
    flex-wrap: nowrap;
    font-size: 16px;
    font-weight: bold;
    justify-content: right;
  }
  `