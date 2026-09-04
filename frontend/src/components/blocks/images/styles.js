import styled from "styled-components";

export const StyledImageBlock = styled.div`
  width: ${(props)=>props.big?'930px':'100%'};
  heigth: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  overflow-y: ${(props)=>props.big&&'scroll'};
  margin-left: ${(props)=>props.big&&'auto'};
  margin-right: ${(props)=>props.big&&'auto'};
  img {
    width: ${(props)=>props.big&&'300px'};
    height: ${(props)=>props.big&&'300px'};
  }
`

export const StyledBigImage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  background-color: ivory;
  img {
    width: 100vw;
    height: 100vh;
    object-fit: contain;
  }
  button {
    position: absolute;
    top: 5px;
    right: 5px;
    width: 30px;
    height: 30px;
    font-size: 24px;
  }
`