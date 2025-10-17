import { useState, useEffect } from "react";

export default function ResponsiveComp() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: "10px" }}>
      <p>Name: Mohith</p>
      <p>Roll: 123</p>
      <p>Course: CSE</p>
    </div>
  );
}
