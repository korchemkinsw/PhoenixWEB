import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

export const StyledButton = styled(Link)`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: auto;
  height: 100%;
  width: 100%;
  text-decoration: none;
  border: 2px solid ${(props) => props.theme.colorBorder};
  border-radius: 4px;

  &:disabled{
    opacity: 0.5;
  }
  &:hover,
  &:active {
    cursor: pointer;
  `;
