import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Section1 from "./loc1";
import Section2 from "./loc2";
import Section3 from "./loc3";
import Section4 from "./loc4";
import Testing from "./testloc";

function Location() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on route change
  }, [location.pathname]); // Trigger when pathname changes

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
