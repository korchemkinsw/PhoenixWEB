import React, { useState, useEffect, useRef } from "react";
import { StyledWrapper, StyledHead, StyledList } from "./styles";

export default function Zones({zones}) {
  const listRef = useRef(null)
  const [height, setHeight] = useState(0)
  useEffect(() => {
    if (listRef.current) {
      setHeight(listRef.current.offsetHeight)
    }
  },[])

  return (
    <StyledWrapper>
      <StyledHead>
        <span className="head">№</span>
        <span className="head">Описание шлейфа</span>
      </StyledHead>
      <div ref={listRef} style={{display:"block", height: "100%", width: "100%"}}>
        <StyledList style={{height: `${height}px`, overflowY: "scroll"}}>
        {
          zones && zones.length && zones.map((zone, index) => (
            <li key={index}>
              <span>{zone.zone}</span>
              <span>{zone.message}</span>
            </li>
          ))
        }
        </StyledList>
      </div>
    </StyledWrapper>
  )
}