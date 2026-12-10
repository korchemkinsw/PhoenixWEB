import styled from "styled-components";

export const StyledWrapper = styled.article`
  width: 100%;
  height: 100%;  
  position: relative;
  background-color: white;
  `

export const StyledButtonWrap = styled.div`
  display: block;
  width: 25px;
  height: 25px;
  margin-left: auto;
  margin-right: 5px;
  margin-top: 5px;
  position: relative;
  top: 10px;
  right: 5px;
  `

export const StyledCardWrap = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  `

export const StyledGroupsWrap = styled.div`
  width: 25%;
  height: 100%;
  display: flex;
  flex-direction: column;
  `

export const StyledGroupWrap = styled.div`
  width: 75%;
  height: 100%;
  display: flex;
  flex-direction: column;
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
  }
  `