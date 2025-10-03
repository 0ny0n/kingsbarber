import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Section1 from "./loc1";
import Section2 from "./loc2";
import Section3 from "./loc3";
import Section4 from "./loc4";
import Testing from "./testloc";

function Location() {

  return (
    <>
      {/* <Testing /> */}
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
    </>
  );
}

export default Location;
