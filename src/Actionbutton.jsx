import React from "react";
import styled from "@emotion/styled";


const StyledButton = styled.button`
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #6c63ff;
  color: white;
  cursor: pointer;
`;

const ActionButton = ({ label, ...rest }) => {
  return <StyledButton {...rest}>{label}</StyledButton>;
};

export default ActionButton;