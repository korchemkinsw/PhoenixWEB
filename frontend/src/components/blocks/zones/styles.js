import styled from "styled-components";

export const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  `

export const StyledHead = styled.div`
    margin-left: 10px;
    display: flex;
    width: 100%;
    height: 25px;
    gap: 5px;
    span {
      font-weight: bold;
      display: flex;
      overflow: hidden;
    }
    span:nth-child(1) {
      width: 30px;
    }
    span:nth-child(2) {
      width: auto;
    }
    `

export const StyledList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
  li {
    margin-left: 10px;
    display: flex;
    gap: 5px;
  };
  li span {
    display: flex;
    overflow: hidden;
  };
  li span:nth-child(1) {
    width: 30px;
  };
  li span:nth-child(2) {
    width: auto;
  }`
