import { ReactNode } from "react";
import NavBar from "../features/landingPage/components/NavBar";

interface MarketingLayout {
  children: ReactNode;
}
const MarketingLayout = ({ children }: MarketingLayout) => {
  return (
    <div>
      <NavBar />
      {children}
    </div>
  );
};

export default MarketingLayout;
