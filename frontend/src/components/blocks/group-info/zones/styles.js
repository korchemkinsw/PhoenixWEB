import styled from "styled-components";

export const StyledRow = styled.div`
    margin-left: 10px;
    display: grid;
    grid-template-columns: 30px auto;
    width: 90%;
    height: 25px;
    gap: 5px;
    span.head {
      font-weight: bold;
    }
    span:nth-child(1) {
      display: flex;
      width: 30px;
      overflow: hidden;
      }
    span:nth-child(2) {
      display: flex;
      width: auto;
      overflow: hidden;
    `;
