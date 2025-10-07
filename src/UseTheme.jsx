import { useEffect, useState } from "react";

const UseTheme = () => {
  const [theme, setTheme] = useState('white')
  useEffect(() => {
    setTheme(JSON.parse(localStorage.getItem("colour")))
  }, [theme]);

  const toggle = () => {
    const pk=(theme === "white" ? "black" : "white");
    setTheme(pk)
    localStorage.setItem("colour", JSON.stringify(pk));
  }

  return { theme, toggle }
};

export default UseTheme;
