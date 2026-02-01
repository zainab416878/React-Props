import React from "react";
import styled from "@emotion/styled";

const CardWrapper = styled.div`
  width: 220px;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0px 4px 10px rgba(0,0,0,0.1);
  text-align: center;
  background: white;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
  }`;

const Name = styled.h3`
  margin-bottom: 5px;
  color: #333;`;

const Text = styled.p`
  margin: 5px 0;
  color: gray;`;

const Button = styled.button`
  margin-top: 10px;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  background: #6c63ff;
  color: white;
  cursor: pointer;

  &:hover {
    background: #574bff;
  }`;



const Card = (props) => {
    return (
        <CardWrapper>
            <Name>{props.name}</Name>
            <Text>{props.age}</Text>
            <Text>{props.role}</Text>
            <Button>View Profile</Button>
        </CardWrapper>
    )

}

export default Card