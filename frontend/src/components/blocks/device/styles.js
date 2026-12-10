import styled from "styled-components";

export const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  `

export const StyledItem = styled.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 10px;
  height: 40px;
  font-size: 18px;
  overflow: hidden;
  span {
    width: 200px;
    display: flex;
    flex-wrap: nowrap;
    font-size: 16px;
    font-weight: bold;
    justify-content: right;
  }
  `

  export const StyledAdditional = styled.div`
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  gap: 10px;
  height: 100%;
  font-size: 18px;
  overflow: hidden;
  span {
    width: 100%;
    display: flex;
    flex-wrap: nowrap;
    font-size: 16px;
    font-weight: bold;
    justify-content: left;
  }
  `