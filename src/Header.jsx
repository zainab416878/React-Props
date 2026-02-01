import React from "react";
import styled from "@emotion/styled";


const HeaderWrapper = styled.div`
  padding: 20px 40px;
  background: #6c63ff;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Header = (props) => {
    return(
        <HeaderWrapper {...props}>
            <h2>{props.title}</h2>
            <p>{props.subtitle}</p>
        </HeaderWrapper>

    )
}

export default Header