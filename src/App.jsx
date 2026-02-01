import React from "react";
import styled from "@emotion/styled";
import Card from "./Cards";
import Header from "./Header";
import ActionButton from "./Actionbutton";

const oyinInfo = {
  name: "oyin",
  age: 17,
  role: "software learning"
}


const App = () => {
  return (
    <div>
          <Header 
        title="Student Profiles"
        subtitle="Using Props and Spread Operators"
        style={{ boxShadow: "0px 4px 10px rgba(0,0,0,0.2)" }}
      />

      <div style={{ padding: "20px" }}>
        <ActionButton 
          label="Add New Student"
          style={{ marginBottom: "20px" }}
        />
      </div>


    <div style={{display: "flex", gap: "20px"}}>
      <Card {...oyinInfo}/>
      <Card name="ayo" age={18} role="student"/>
      <Card name="ayinke" age={14} role="designer"/>
    </div>
    </div>
  )
}



export default App
