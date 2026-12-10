import styled from "styled-components";

export const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  `

export const StyledItem = styled.div`
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  height: 50%;
  font-size: 18px;
  span {
    width: 100%;
    display: flex;
    flex-wrap: nowrap;
    font-size: 16px;
    font-weight: bold;
    justify-content: left;
    margin-bottom: 10px;
  }
  textarea {
    height: 90%;
    font-size: 16px;
    margin-right: 10px;
  }
  ul {
    margin: 0;
  }
  li {
    display: flex;
    span:nth-child(1) {
      width: 150px;
    }
    span:nth-child(2) {
      font-weight: inherit;
    }
  }
  `
  