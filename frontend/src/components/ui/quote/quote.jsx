import React from "react";
import { StyledQuote } from "./styles";

export default function Quote({quote, author}){
  return (
    <StyledQuote>
      <p>"{quote}"</p>
      <footer>{author}</footer>
    </StyledQuote>
  )
}