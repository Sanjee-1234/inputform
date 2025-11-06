import React from "react";

function UserForm({ setUserData }) {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setUserData((prev) => {
      if (type === "checkbox") {
        const skills = checked
          ? [...prev.skills, value]
          : prev.skills.filter((s) => s !== value);
        return { ...prev, skills };
      } else {
        return { ...prev, [name]: value };
      }
    });
  };
  return (
    <form className="user-form">
        <h3>Name:</h3>
      <label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          onChange={handleChange}
        />
      </label><br></br>
       <h3> phone Number:</h3>
      <label>
        <input
          type="text"
          name="enrollment"
          placeholder="Enter your phonenumber"
          onChange={handleChange}
        />
      </label><br></br>

        <h3>Email:</h3>
      <label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          onChange={handleChange}
        />
      </label>
<br></br>
        <h3>Bio:</h3>
      <label>
        <textarea
          name="bio"
          rows="3"
          placeholder="Write something about yourself..."
          onChange={handleChange}
        />
      </label>
      <br></br>
      <label>
        <h3>Gender:</h3>
        <div className="radio-group">
          <label><input type="radio" name="gender" value="Male" onChange={handleChange}/> Male</label>
          <label><input type="radio" name="gender" value="Female" onChange={handleChange}/> Female</label>
          <label><input type="radio" name="gender" value="Other" onChange={handleChange}/> Other</label>
        </div>
      </label>
<br></br>
        <h3>Skills:</h3>
      <label>
        <div className="checkbox-group">
          <label><input type="checkbox" value="React" onChange={handleChange}/> React</label>
          <label><input type="checkbox" value="Node.js" onChange={handleChange}/> Node.js</label>
          <label><input type="checkbox" value="CSS" onChange={handleChange}/> CSS</label>
          <label><input type="checkbox" value="JavaScript" onChange={handleChange}/> JavaScript</label>
        </div>
      </label>
<br></br><br></br>
      
    </form>
  );
}

export default UserForm;