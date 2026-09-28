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
`

export const StyledBigImage = styled.div`
  position: absolute;
  width: 100vw;
  height: 100vh;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: ivory;
`

export const StyledImageFrame = styled.div`
  max-width: fit-content;
  width: 100%;
  max-height: ${(props)=>props.big?"70vh":"100vh"};
  height: ${(props)=>props.big?"70%":"100%"};
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: ${(props)=>props.big&&"140px"};
  img {
    object-fit: contain;
    max-height: 100%;
    max-width: 100%;
  }
`

export const StyledButton = styled.div`
  position: relative;
  top: 30px;
  margin-left: auto;
  display: flex;
  span {
    width: 30px;
    height: 30px;
  }
`

export const StyledBullets = styled.div`
  position: relative;
  bottom: 30px;
`
