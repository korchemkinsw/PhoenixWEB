import React, { useRef, useState, useEffect } from "react";

export default function Scroll() {
  const listRef = useRef(null)
  const [scroll, setScroll] = useState(0)
  const handleScroll = (event) => {
    setScroll(event.currentTarget.scrollTop)
    console.log(scroll)
  }
  //console.log(listRef.current.clientHeight)
  return(
    <div style={{display: 'block', width: '100vw', height: '100vh'}}>
      <div ref={listRef} style={{display: 'block', width: '100%', height: '100%', overflowY: 'scroll'}} onScroll={handleScroll}>
        <div style={{display: 'block', width: '100%', height: '10000px'}} />
      </div>
    </div>
  )
}