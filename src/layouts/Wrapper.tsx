"use client";

import AnimationProvider from "@/hooks/AnimationProvider";
import { animationCreate } from "@/utils/utils";
import { ReactNode, useEffect } from "react";


const Wrapper = ({ children }: { children: ReactNode }) => {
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
