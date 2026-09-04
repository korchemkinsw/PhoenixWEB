import React, {useState} from "react";
import Button from "/src/components/ui/button/button"
import { StyledImageBlock, StyledBigImage } from "./styles";

export default function Images ({images, ...props}) {
  const [url, setUrl] = useState('')
  console.log(props.big)
  return (
    <StyledImageBlock {...props}>
      {
        images && images.length ? images.map((image, index) =>(
          <img src={image.url} alt={`Photo${index}`} width="100" height="100" onClick={() => setUrl(image.url)}/>
        )):<div />
      }
      {
        url && 
        <StyledBigImage>
          <img src={url} alt="Photo" width="" height="" />
          <Button onClick={() => setUrl('')} />
        </StyledBigImage>
      }
    </StyledImageBlock>
  )
}