import styled from "styled-components";

export const StyledList = styled.ul`
  list-style: none;
  margin-left: 10px;
  margin-right:10px;
  padding: 0;
  display: flex;
  flex-direction: column;
  li.select {
    background-color: gainsboro;
  };
  `

export const StyledRow = styled.li`
    display: grid;
    grid-template-columns: 25px 70px 35px 40% auto;
    width: 100%;
    height: 25px;
    gap: 5px;
    cursor: pointer;
    span:nth-child(1) {
      display: flex;
      flex-wrap: nowrap;
      width: 20px;
      height: 15px;
      margin: auto;
      border-radius: 50%;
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
      span.test {
        background-color: white;
        border: 2px solid blue;
        :before {
          content: "S";
          display: block;
          position: relative;
          left: 0;
          right: 0;
          margin: auto;
          line-height: 16px;
          font-size: 16px;
          font-weight: bold;
          }
        }
      span.disabled {
        height: 20px;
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