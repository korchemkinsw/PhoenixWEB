import React, {useState} from "react";
import Button from "/src/components/ui/button/button"
import Bullets from "/src/components/ui/bullets/bullets";
import { StyledImageBlock, StyledBigImage, StyledImageFrame, StyledButton, StyledBullets } from "./styles";

export default function Images ({images, ...props}) {
  const [current, setCurrent] = useState(9);
  const prev = current - 1 < 0 ? images.length - 1 : current - 1;
  const next = current + 1 === images.length ? 0 : current + 1;
  const [touchPosition, setTouchPosition] = useState([0, 0]);
  const handleTouchStart = (e) => {
    setTouchPosition([e.targetTouches[0].screenX, e.targetTouches[0].screenY]);
  }
  const handleTouchEnd = (e) => {
    const deltaX = e.changedTouches[0].screenX - touchPosition[0];
    const deltaY = e.changedTouches[0].screenY - touchPosition[1];
    Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 150 && deltaX > 0 ? setCurrent(next) : setCurrent(prev);
    Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 150 && setCurrent(9)
  }
  return (
    <StyledImageBlock {...props}>
      {
        images && images.length ? images.map((image, index) =>(
          <img key={image.url} src={image.url} alt={`Photo${index}`} width={props.big?"230":"100"} height={props.big?"230":"100"} onClick={() => setCurrent(index)}/>
        )):<div />
      }
      {
        current < 9 && 
        <StyledBigImage {...props} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <StyledImageFrame  {...props}>
            <StyledButton>
              <span />
              <span><Button onClick={() => setCurrent(9)} styleButton ="close" /></span>
            </StyledButton>
            <img src={images[current].url} alt="Photo" width="" height="" />
            {
              images && images.length > 1 &&
              <StyledBullets>
                <Bullets length={images.length} current={current} setCurrent={setCurrent} {...props} />
              </StyledBullets>
            }
          </StyledImageFrame>
          
        </StyledBigImage>
      }
    </StyledImageBlock>
  )
}