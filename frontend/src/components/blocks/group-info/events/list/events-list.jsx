import React, {useState, useEffect, useRef} from "react";
import VirtualScroll from "/src/components/ui/virtual-scroll/virtual-scroll";
import { StyledWrapper, StyledRow } from "./styles";

export default function EventsList({data}) {
  const listRef = useRef(null)
  const [height, setHeight] = useState(0)
  useEffect(() => {
    if (listRef.current) {
      setHeight(listRef.current.offsetHeight)
    }
  },[])

  const rows = new Array(data.length).fill(null).map((_, index) => {
    return(
      <StyledRow 
        key={index}
        type={
          data[index].code.includes("E1") ? "alarm" :
          data[index].typecode.toLowerCase().includes("восстановление") ? "restore" :
          data[index].typecode.toLowerCase().includes("постановка") ? "arm" :
          data[index].typecode.toLowerCase().includes("снятие") ? "disarm" : "default"
        }
      >
        <span>{data[index].line}</span>
        <span>
          {data[index].timeevent.split(' ',2)[0].split('-',3)[2]}/
          {data[index].timeevent.split(' ',2)[0].split('-',3)[1]}/
          {data[index].timeevent.split(' ',2)[0].split('-',3)[0]}
        </span>
        <span>{data[index].timeevent.split(' ',2)[1].split('+',1)[0]}</span>
        <span>{data[index].code}</span>
        <span>{data[index].typecode}</span>
        <span>{data[index].group_field}</span>
        <span>{data[index].zone}</span>
        <span>{data[index].message}</span>
        <span>{data[index].result_text}</span>
      </StyledRow>
    )
  })
  return (
    <StyledWrapper>
      <StyledRow className="head">
        <span>Лин.</span>
        <span>Дата</span>
        <span>Время</span>
        <span>Код</span>
        <span>Тип события</span>
        <span>Гр.</span>
        <span>Шл.</span>
        <span>Описание события</span>
        <span>Результат тревоги</span>
      </StyledRow>
      <div ref={listRef} style={{display:"block", height: "100%", width: "100%"}}>
        <VirtualScroll
          rowHeight={25}
          totalItems={data.length}
          containerHeight='100%'
          items={rows}
          visibleItemsLength={Math.ceil(height/25)}
        />
      </div>
    </StyledWrapper>
  )
}