import styled from "styled-components";

export const StyledBullets = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  gap: 5px;
  span{
    margin-top: auto;
    margin-bottom: auto;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: white;
    border: 1px solid black;
  }
  span.current {
    width: 15px;
    height: 15px;
    background-color: red;
  }
  `
