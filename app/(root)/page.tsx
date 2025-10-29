import React from "react";
import Hello from "../../components/hello";

export default function Home() {

  console.log("Home page rendered");
  return (
    <div>
      <h1>Welcome to My Next.js App!</h1>
      <p>This is the home page.</p>

      <Hello />
    </div>
  );
}