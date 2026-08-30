import React from "react";
import { StyledButton } from "./styles";

export default function Button({ children, link, ...props }) {
  return (
    <StyledButton
      {...props}
      {...(link ? { to: link } : { as: "button", type: "button" })}
    >
      {children}
    </StyledButton>
  );
}
