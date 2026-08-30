import React, { useState, useEffect, useRef } from "react";
import VirtualScroll from "/src/components/ui/virtual-scroll/virtual-scroll";
import { StyledRow } from "./styles";

export default function Zones({zones}) {
  const listRef = useRef(null)
  const [height, setHeight] = useState(0)
  useEffect(() => {
    if (listRef.current) {
      setHeight(listRef.current.offsetHeight)
    }
  },[])
  const rows = new Array(zones.length).fill(null).map((_, index) => {
    return(
      <StyledRow 
        key={index} 
      >
        <span>{zones[index].zone}</span>
        <span>{zones[index].message}</span>
      </StyledRow>
    )
  })
  return (
    <div>
      <StyledRow>
        <span className="head">№</span>
        <span className="head">Описание шлейфа</span>
      </StyledRow>
      <div ref={listRef} style={{display:"block", height: "100%", width: "100%"}}>
        <VirtualScroll
          rowHeight={25}
          totalItems={zones.length}
          containerHeight='100%'
          items={rows}
          visibleItemsLength={Math.ceil(height/25)}
        />
      </div>
    </div>
  )
}