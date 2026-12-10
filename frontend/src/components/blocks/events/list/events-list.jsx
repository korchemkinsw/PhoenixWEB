import React, {useState, useEffect, useRef} from "react";
import { StyledWrapper, StyledHead, StyledList, StyledItem } from "./styles";

export default function EventsList({data}) {
  const listRef = useRef(null)
  const [height, setHeight] = useState(0)
  useEffect(() => {
    if (listRef.current) {
      setHeight(listRef.current.offsetHeight)
    }
  },[])

  return (
    <StyledWrapper>
      <StyledHead className="head">
        <span>Лин.</span>
        <span>Дата</span>
        <span>Время</span>
        <span>Код</span>
        <span>Тип события</span>
        <span>Гр.</span>
        <span>Шл.</span>
        <span>Описание события</span>
        <span>Результат тревоги</span>
      </StyledHead>
      <div ref={listRef} style={{display:"block", height: "100%", width: "100%"}}>
        <StyledList style={{height: `${height}px`, overflowY: "scroll"}}>
          {
            data && data.length && data.map((item, index) => (
              <StyledItem
                key={item.event_id}
                type={
                  item.code.includes("E1") ? "alarm" :
                  item.typecode.toLowerCase().includes("восстановление") ? "restore" :
                  item.typecode.toLowerCase().includes("постановка") ? "arm" :
                  item.typecode.toLowerCase().includes("снятие") ? "disarm" : "default"
                }
              >
                <span>{item.line}</span>
                <span>
                  {item.timeevent.split(' ',2)[0].split('-',3)[2]}/
                  {item.timeevent.split(' ',2)[0].split('-',3)[1]}/
                  {item.timeevent.split(' ',2)[0].split('-',3)[0]}
                </span>
                <span>{item.timeevent.split(' ',2)[1].split('+',1)[0]}</span>
                <span>{item.code}</span>
                <span>{item.typecode}</span>
                <span>{item.group_field}</span>
                <span>{item.zone}</span>
                <span>{item.message}</span>
                <span>{item.result_text}</span>
              </StyledItem>
            ))
          }
        </StyledList>
      </div>
    </StyledWrapper>
  )
}