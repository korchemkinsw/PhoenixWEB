import styled from "styled-components";

export const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  wrap: nowrap;
  owerflov: hidden;
  `

export const StyledMenu = styled.ul`
  margin-top: 0;
  padding: 0;
  list-style: none;
  width: 100%;
  height: 50px;
  display: flex;
  wrap: nowrap;
  li:last-child {
    width: 100%;
    cursor: default;
  }
  li.active {
    border: 1px solid gray;
    border-radius: 5px;
    border-bottom: 1px solid white;
  }
  `

export const StyledItem = styled.li`
  padding-left: 5px;
  padding-right: 5px;
  display: flex;
  flex-direction: column;
  font-weight: bold;
  cursor: pointer;
  border-bottom: 1px solid gray;
  span {
    width: 25px;
    height: 25px;
    margin-left: auto;
    margin-right: auto;
  }`