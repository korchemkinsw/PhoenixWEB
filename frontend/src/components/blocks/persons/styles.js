import styled from "styled-components";

export const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-x: scroll;
  `

export const StyledHead = styled.div`
  width: 100%;
  height: 30px;
  display: flex;
  flex-wrap: nowrap;
  font-weight: bold;
  span:nth-child(1){
    width: 30px;
  }
  span:nth-child(2){
    width: 350px;
  }
  span:nth-child(3){
    width: 150px;
  }
  span:nth-child(4){
    width: 150px;
  }
  span:nth-child(5){
    width: 300px;
  }
  span:nth-child(6){
    width: 150px;
  }
  span:nth-child(7){
    width: auto;
  }
  `

export const StyledList = styled.ul`
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  list-style: none;
  height: 95%;
  gap: 10px;
  overflow-y: scroll;
  `

export const StyledPerson = styled.li`
  display: flex;
  flex-wrap: nowrap;
  width: 100%;
  border-top: 1px solid gray;
  span:nth-child(1){
    width: 30px;
  }
  span:nth-child(2){
    width: 350px;
  }
  span:nth-child(3){
    width: 150px;
  }
  span:nth-child(4){
    width: 150px;
  }
  span:nth-child(5){
    width: 300px;
  }
  span:nth-child(6){
    width: auto;
  }
  ul {
    width: 600px;
    height: auto;
    gap: 5px;
    overflow: hidden;
  }
  `

export const StyledPhone = styled.li`
  display: flex;
  flex-wrap: nowrap;
  span:nth-child(1){
    width: 150px;
  }
  span:nth-child(2){
    width: 150px;
  }
  span:nth-child(3){
    width: 300px;
  }
  `