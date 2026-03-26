"use client";

import { useState, useEffect } from "react";

const GetTime = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const timeString = time.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const checkTime = () => {
    if (time.getHours() < 12) {
      return "Morning";
    } else if (time.getHours() < 16) {
      return "Afternoon";
    } else {
      return "Evening";
    }
  };

  return checkTime();
};

export default GetTime;
