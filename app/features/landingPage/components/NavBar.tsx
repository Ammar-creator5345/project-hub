import { IoRocket } from "react-icons/io5";
import { IoRocketOutline } from "react-icons/io5";
import NavItem from "./NavItem";

const NavBar = () => {
  return (
    <nav className="bg-white shadow-sm flex items-center justify-between p-3 px-10">
      <div className="flex items-center gap-1">
        <IoRocket size={30} />
        <h1 className="text-2xl font-bold">ProjectHub</h1>
      </div>
      <div className="flex items-center justify-center gap-8">
        <NavItem title="Features" navigationUrl="/features" />
        <NavItem title="Pricing" navigationUrl="/pricing" />
        <NavItem title="Login" navigationUrl="/login" />
        <NavItem title="Get Started" isLastItem={true} navigationUrl="/login" />
      </div>
    </nav>
  );
};

export default NavBar;
