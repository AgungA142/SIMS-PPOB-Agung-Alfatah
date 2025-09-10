import React from "react";

export default function Hello({ name }) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Hello, {name} 👋</h1>
      <p>Laravel 12 + Inertia + React sudah jalan!</p>
    </div>
  );
}
