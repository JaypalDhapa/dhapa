"use client";

import { useEffect, useState } from "react";

export default function Time() {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(new Date().toString());
  }, []);

  return <div>{time}</div>;
}