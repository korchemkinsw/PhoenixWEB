import styled from "styled-components";
import { Link } from "react-router-dom";

export const StyledLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  height: 30px;
  width: auto;
  margin-left: 30px;
  margin-top: auto;
  margin-bottom: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 24px;
  font-weight: bold;
  svg {
    margin-right: 5px;
    height: inherit;
    fill: black;
  }
`;
