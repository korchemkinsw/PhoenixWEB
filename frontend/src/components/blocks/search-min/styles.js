import styled from "styled-components";

export const StyledSearch = styled.form`
  width: 99%;
  height: 25px;
  display: grid;
  margin-left: 5px;
  margin-right: 5px;
  grid-template-columns: auto 30px;
  gap: 5px;
  label {
    display: flex;
    gap: 5px;
    span {
      font-weight: bold;
    }
    input {
      width: 100%;
    }
  }
  `

export const StyledButtonWrapper = styled.div`
  width: 25px;
  height: 25px;
  padding: 0;
  margin: 0;
  `
