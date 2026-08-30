import styled from "styled-components";

export const StyledAvatar = styled.div`
  display: flex;
  overflow: hidden;
  width: ${(props) =>
    props.type && props.type==="rectangle"
      ? `${props.size.length ? props.size * 0.75 : 27}px`
      : `${props.size.length ? props.size : 36}px`};
  height: ${(props) => `${props.size.length ? props.size : 36}px`};
  min-width: 36px;
  min-height: 36px;
  border: 2px solid ${(props) => props.theme.colorBasic};
  border-radius: ${(props) => (props.type && props.type==="circle" ? "50%" : "10%")};
  svg {
    margin: auto 2px;
    fill: ${(props) => props.theme.colorBasic};
  }
  img {
    object-fit: cover;
  }
`;
