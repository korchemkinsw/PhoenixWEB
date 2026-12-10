import styled from "styled-components";

export const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  margin-left: 5px;
  display: flex;
  flex-direction: column;
  gap: 5px;
`
export const StyledHead = styled.div`
  width: 100%;
  height: 25px;
  display: flex;
  span {
    font-weight: bold;
    display: flex;
    overflow: hidden;
  }
  span:nth-child(1) {
    width: 40px;
  }
  span:nth-child(2) {
    width: 100px;
  }
  span:nth-child(3) {
    width: 70px;
  }
  span:nth-child(4) {
    width: 50px;
  }
  span:nth-child(5) {
    width: 350px;
  }
  span:nth-child(6) {
    width: 40px;
  }
  span:nth-child(7) {
    width: 40px;
  }
  span:nth-child(8) {
    width: 350px;
  }
  span:nth-child(9) {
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
  `
export const StyledItem = styled.li`  
    display: flex;
    
    background-color: ${(props) => props.type === "alarm" ? "red":
                                 props.type === "restore" ? "yellow":
                                 props.type === "arm" ? "blue":
                                 props.type === "disarm" ? "green": "inherit"};
    color: ${(props) => props.type === "alarm" ? "white":
                      props.type === "arm" ? "white":
                      props.type === "disarm" ? "white": "inherit"};
  span {
    display: flex;
    overflow: hidden;
  };
  span:nth-child(1) {
    width: 40px;
  };
  span:nth-child(2) {
    width: 100px;
  }
  span:nth-child(3) {
    width: 70px;
  };
  span:nth-child(4) {
    width: 50px;
  }
  span:nth-child(5) {
    width: 350px;
  };
  span:nth-child(6) {
    width: 40px;
  }
  span:nth-child(7) {
    width: 40px;
  };
  span:nth-child(8) {
    width: 350px;
  }
  span:nth-child(9) {
    width: auto;
  }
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