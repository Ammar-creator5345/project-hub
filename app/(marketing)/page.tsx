import FeatureSection from "@/app/features/landingPage/components/FeatureSection";
import NavBar from "@/app/features/landingPage/components/NavBar";
import NavItem from "@/app/features/landingPage/components/NavItem";
import { CiMenuKebab } from "react-icons/ci";
import { CgMenuLeft } from "react-icons/cg";
import { BsChatDots } from "react-icons/bs";
import { VscGraphLine } from "react-icons/vsc";

export default function Home() {
  return (
    <div>
      <div className="w-2/3 m-auto my-17">
        <h1 className="text-5xl font-bold text-center mx-20">
          Bring Clarity and speed to your team projects
        </h1>
        <p className="mt-4 text-center text-[#333131]">
          ProjectHub is the modern platform for developers and teams to track
          work,collaboration seamlesy and ship faster
        </p>
        <div className="flex-center mt-4">
          <NavItem
            title="Get Started"
            isLastItem={true}
            navigationUrl="/login"
          />
        </div>
      </div>
      <div className="flex-center gap-5">
        <FeatureSection
          icon={
            <div className="flex-center">
              <CiMenuKebab size={40} />
              <CgMenuLeft size={40} className="-translate-x-3" />
            </div>
          }
          title="Project Tracking"
          para="Organize tasks,set deadlines,and monitor progress with ease"
        />
        <FeatureSection
          icon={<BsChatDots size={40} />}
          title="Real-time Collaboration"
          para="Communicate share files and co-edit documents instant"
        />
        <FeatureSection
          icon={<VscGraphLine size={40} />}
          title="Powerful Analytics"
          para="Gain insights into team performance and project health"
        />
      </div>
    </div>
  );
}
