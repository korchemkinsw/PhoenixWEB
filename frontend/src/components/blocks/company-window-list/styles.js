import styled from "styled-components";

export const StyledRow = styled.div`
    display: grid;
    grid-template-columns: 25px 70px 35px 40% auto;
    width: 100%;
    height: 25px;
    gap: 5px;
    cursor: pointer;
    span.test {
      background-color: blue;
      }
    span.disabled {
      background-color: red;
      }
    span:nth-child(1) {
      display: flex;
      flex-wrap: nowrap;
      width: 25px;
      overflow: hidden;
      }
    span:nth-child(2) {
      display: flex;
      flex-wrap: nowrap;
      width: 70px;
      overflow: hidden;
      }
    span:nth-child(3) {
      display: flex;
      flex-wrap: nowrap;
      overflow: hidden;
      }
    span:nth-child(4) {
      display: flex;
      flex-wrap: nowrap;
      overflow: hidden;
      }
    span:nth-child(5) {
      display: flex;
      flex-wrap: nowrap;
      overflow: hidden;
      }
    `;

export const StyledWrapper = styled.article`
  margin: 5px;
  padding: 0;
  display flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  div.select {
    color: white;
    background-color: gray;
    }
  `;

export const StyledHead = styled.p`
  margin: 0;
  padding: 0;
  font-weight: bold;
  display: grid;
  grid-template-columns: 25px 70px 35px 40% auto;
  width: 100%;
  height: 25px;
  gap: 5px;
  span:nth-child(1) {
    display: flex;
    flex-wrap: wrap;
    width: 25px;
    overflow: hidden;
    }
  span:nth-child(2) {
    display: flex;
    flex-wrap: wrap;
    width: 70px;
    overflow: hidden;
    }
  span:nth-child(3) {
    display: flex;
    flex-wrap: wrap;
    overflow: hidden;
    }
  `;