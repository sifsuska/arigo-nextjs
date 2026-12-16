"use client";

import AnimationProvider from "@/hooks/AnimationProvider";
import { animationCreate } from "@/utils/utils";
import { useEffect } from "react";


const Wrapper = ({ children }: any) => {
  useEffect(() => {
    // animation
    const timer = setTimeout(() => {
      animationCreate();
    }, 100);

    return () => clearTimeout(timer);
  }, []);



  return <>
    <AnimationProvider />
    {children}
  </>;
};

export default Wrapper;
