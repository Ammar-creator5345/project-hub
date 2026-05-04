import PlanSection from "@/app/features/landingPage/sections/pricing/PlanSection";

const Pricing = () => {
  return (
    <div>
      <div className="mt-15">
        <h1 className="text-5xl font-bold text-center">
          Simple, transparent pricing
        </h1>
        <p className="text-lg text-secondary-text-color text-center mt-3">
          Choose one of given plans
        </p>
      </div>
      <div className="flex-center gap-10 mt-5">
        <PlanSection
          planType="Team"
          subTitle="For individuals & small teams"
          pricing="499"
          planBenefits={[
            "Basic project boards",
            "Unlimited tasks",
            "5 collaborators",
            "Email support",
          ]}
          buttonTitle="Sign Up"
        />
        <PlanSection
          planType="Free"
          subTitle="For growing teams"
          pricing="0"
          planBenefits={[
            "Everything in free",
            "Advance project views",
            "Unlimited collaborators",
            "Priority support",
          ]}
          buttonTitle="Get Started"
          isPro={true}
        />
        <PlanSection
          planType="Pro"
          subTitle="For large organizations"
          pricing="999"
          planBenefits={[
            "Enterprize integrations",
            "Unlimited tasks",
            "5 collaborators",
            "Email support",
          ]}
          buttonTitle="Contact Sales"
        />
      </div>
    </div>
  );
};

export default Pricing;
