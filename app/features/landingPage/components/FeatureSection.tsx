import { ReactNode } from "react";

interface FeatureSectionTypes {
  icon: ReactNode;
  title: string;
  para: string;
}
const FeatureSection = ({ icon, title, para }: FeatureSectionTypes) => {
  return (
    <div className="shadow-lg border bg-white border-[#f7f1f1] w-65 rounded-[40px] p-4 py-9">
      <div className="flex-center text-[#9c9494]">{icon}</div>
      <div>
        <h1 className="text-lg font-bold text-[#4d4949] text-center mt-3">
          {title}
        </h1>
        <p className="text-[#9c9494] text-[15px] leading-5 text-center mt-1">
          {para}
        </p>
      </div>
    </div>
  );
};

export default FeatureSection;
