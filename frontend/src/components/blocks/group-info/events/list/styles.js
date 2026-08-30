import styled from "styled-components";

export const StyledWrapper = styled.div`
  width: 100%;
  height: 85%;
  display: flex;
  flex-direction: column;
  gap: 5px;
`

export const StyledRow = styled.div`
  width: 100%;
  height: 25px;
  display: grid;
  grid-template-columns: 40px 100px 70px 50px 350px 40px 40px 350px auto;
  background-color: ${(props) => props.type === "alarm" ? "red":
                                 props.type === "restore" ? "yellow":
                                 props.type === "arm" ? "blue":
                                 props.type === "disarm" ? "green": "inherrit"};
  color: ${(props) => props.type === "alarm" ? "white":
                      props.type === "arm" ? "white":
                      props.type === "disarm" ? "white": "inherrit"};
  span {
    display; flex;
    flex-wrap: nowrap;
    overflow: hidden;
  }
`