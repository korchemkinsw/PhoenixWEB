import styled from "styled-components";

export const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  wrap: nowrap;
  owerflov: hidden;
  `
export const StyledGroups = styled.div`
  width: 30%;
  height: 100%;
  display: flex;
  flex-direction: column;
  wrap: nowrap;
  owerflov: hidden;
  `

export const StyledGroupsTitle = styled.p`
  display: flex;
  margin: 5px;
  margin-left: auto;
  margin-right: auto;
  font-weight: bold;
  `

export const StyledGroupsList = styled.ul`
  padding-left: 10px;
  margin: 0;
  list-style: none;
  width: 95%;
  height: 100%;
  display: flex;
  wrap: nowrap;
  flex-direction: column;
  overflow-y: scroll;
  overflow-x: hidden;
  li.current {
    background-color: grey;
    color: white;
  }
  `

export const StyledGroupsItem = styled.li`
  display: grid;
  grid-template-columns: 25px 25px auto;
  width: 100%;
  height: 25px;
  gap: 5px;
  cursor: pointer;
  span.disabled {
    background-color: white;
        border: 2px solid red;
        :before {
          content: "";
          display: block;
          position: relative;
          left: 0;
          right: 0;
          margin: auto;
          width: 4px;
          height: 4px;
          background-color: white;
          box-shadow: 14px 14px 0 10px red, -14px 14px 0 10px red, -14px -14px 0 10px red, 14px -14px 0 10px red;
          rotate: 45deg;
        }
  }
  span:nth-child(1) {
    display: flex;
    width: 20px;
    height: 20px;
    margin: auto;
    border-radius: 50%;
    overflow: hidden;
  }
  span:nth-child(2) {
    display: flex;
    width: 25px;
    overflow: hidden;
  }
  span:nth-child(3) {
    display: flex;
    overflow: hidden;
  }`