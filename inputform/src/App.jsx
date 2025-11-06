import React, { useState } from "react";
import UserForm from "./components/userinputform";
import PreviewCard from "./components/previewcard";

function App() {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    bio: "",
    phonenumber: "",
    gender: "",
    skills: [],
  });

  const appStyle = {
    fontFamily: "'Roboto', sans-serif",
    minHeight: "100vh",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const headingStyle = {
    color: "#8e8a90ff",
    textShadow: "1px 1px 3px rgba(0,0,0,0.2)",
    marginBottom: "30px",
  };

  const contentStyle = {
    display: "flex",
    gap: "40px",
    flexWrap: "wrap",
    justifyContent: "center",
  };

  return (
    <div style={appStyle}>
      <h1 style={headingStyle}>User Details</h1>
      <div style={contentStyle}>
        <UserForm setUserData={setUserData} userData={userData} />
        <PreviewCard userData={userData} />
      </div>
    </div>
  );
}

export default App;