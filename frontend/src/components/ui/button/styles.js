import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

const search = css`
  background-color: green;
  &::before {
    content: "";
    display: block;
    width: 1px;
    height: 80%;
    border: 2px solid brown;
    border-radius: 50%;
    background-color: brown;
    position: relative;
    top: 5%;
    left: 40%;
    margin: auto;
    rotate: -45deg;
  }
  &::after {
    content: "";
    display: block;
    width: 50%;
    height: 50%;
    border: 2px solid gold;
    border-radius: 50%;
    background-color: aqua;
    position: relative;
    top: -10%;
    left: -25%;
  `

const erase = css`
  background-color: white;
  :before {
    content: "";
    display: block;
    position: relative;
    left: 0;
    right: 0;
    margin: auto;
    width: 4px;
    height: 4px;
    background-color: white;
    box-shadow: 14px 14px 0 10px blue, -14px 14px 0 10px blue, -14px -14px 0 10px blue, 14px -14px 0 10px blue;
    rotate: 45deg;
`

const close = css`
  background-color: white;
  border: 3px solid red;
  :before {
    content: "";
    display: block;
    position: relative;
    left: 0;
    right: 0;
    margin: auto;
    width: 4px;
    height: 4px;
    background-color: white;
    box-shadow: 14px 14px 0 10px red, -14px 14px 0 10px red, -14px -14px 0 10px red, 14px -14px 0 10px red;
    rotate: 45deg;
`

export const StyledButton = styled(Link)`
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: auto;
  height: 100%;
  width: 100%;
  text-decoration: none;
  border: 2px solid;
  border-radius: 4px;
  overflow: hidden;
  &:disabled{
    opacity: 0.5;
  }
  &:hover,
  &:active {
    cursor: pointer;
  }
  ${(props) => props.styleButton === "search"&&search}
  ${(props) => props.styleButton === "erase"&&erase}
  ${(props) => props.styleButton === "close"&&close}
  `;
