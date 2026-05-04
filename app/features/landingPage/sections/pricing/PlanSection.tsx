import CustomButton from "@/components/ui/button";

interface PlanSectionTypes {
  planType: "Free" | "Pro" | "Team";
  subTitle: string;
  pricing: string;
  planBenefits: string[];
  buttonTitle: string;
  isPro?: boolean;
}

const PlanSection = ({
  planType,
  subTitle,
  pricing,
  planBenefits,
  buttonTitle,
  isPro = false,
}: PlanSectionTypes) => {
  return (
    <div
      className={`bg-secondary-background shadow-md w-60 p-4 pt-7 pb-5 rounded-4xl relative border-3 ${isPro ? "border-blue-600" : "border-transparent"}`}
    >
      <h1 className="text-2xl font-bold text-center">{planType}</h1>
      <p className="text-sm text-secondary-text-color font-bold text-center">
        {subTitle}
      </p>
      <div className="flex items-center mt-2 mb-2 text-2xl">
        <h1 className="font-bold">${pricing}</h1>
        <h1>/month</h1>
      </div>
      <ul className="ml-4 text-secondary-text-color text-sm">
        {planBenefits.map((value: string, index: number) => (
          <li key={index} className="list-disc">
            {value}
          </li>
        ))}
      </ul>
      <div className="flex-center mt-5">
        <CustomButton title={buttonTitle} />
      </div>
      {isPro && (
        <span className="bg-background absolute top-2 right-2 px-2 p-1 rounded-lg text-xs font-semibold text-secondary-text-color">
          Recommended
        </span>
      )}
    </div>
  );
};

export default PlanSection;
