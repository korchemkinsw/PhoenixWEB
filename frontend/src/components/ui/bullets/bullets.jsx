import React from "react";
import { StyledBullets } from "./styles";

export default function Bullets ({length, current, setCurrent, ...props}) {
  const bullets = []
  for(let i = 0; i < length; i++) {
    if (i !== current ) {
      bullets.push(<span key={i} onClick={() => setCurrent(i)} />)
    }
    else {
      bullets.push(<span key={i} className="current" />)
    }
  }

  return(
    <StyledBullets {...props} >
      {
        bullets && bullets.length && bullets.map((item) => item)
      }
    </StyledBullets>
  )
}