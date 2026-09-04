import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  html {
    height: 100%;
    }
    
  body,
  html {
    margin: 0;
    }
    
  body {
    font-family: Tachoma,sans-serif;
    font-size: 16px;
    line-height: 25px;
    position: relative;
    margin-left: auto;
    margin-right: auto;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    }
    `;