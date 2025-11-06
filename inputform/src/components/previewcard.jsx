import React from "react";

function PreviewCard({ userData }) {
  const { name, email, bio,enrollment, gender, skills, } = userData;

  return (
    <div className="card">
      <h2>Live Preview</h2>
      <div className="card-content">
        <p><strong>Name:</strong> {name || "—"}</p>
        <p><strong>Email:</strong> {email || "—"}</p>
        <p><strong>Bio:</strong> {bio || "—"}</p>
        <p><strong>phonenumber:</strong>{enrollment || "-"}</p>
        <p><strong>Gender:</strong> {gender || "—"}</p>
        <p><strong>Skills:</strong> {skills.length > 0 ? skills.join(", ") : "—"}</p>
      </div>
    </div>
  );
}

export default PreviewCard;