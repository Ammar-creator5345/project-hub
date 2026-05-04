import React from "react";
// Importing specific sets from react-icons
import {
  IoCheckmarkCircleOutline,
  IoPeopleOutline,
  IoFlashOutline,
  IoLayersOutline,
  IoShieldCheckmarkOutline,
} from "react-icons/io5";
import { FiGitBranch } from "react-icons/fi";

interface FeatureProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  colorClass: string;
}

const FeatureCard: React.FC<FeatureProps> = ({
  title,
  description,
  icon,
  colorClass,
}) => (
  <div className="group relative rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md hover:border-blue-200">
    <div
      className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl ${colorClass}`}
    >
      <span className="text-2xl">{icon}</span>
    </div>
    <h3 className="mb-3 text-lg font-bold text-slate-900">{title}</h3>
    <p className="text-sm leading-relaxed text-slate-500">{description}</p>
  </div>
);

const FeaturesPage: React.FC = () => {
  const features = [
    {
      title: "Task Management",
      description:
        "Organize work with subtasks, dependencies, and automated status updates. Keep everyone aligned effortlessly.",
      icon: <IoCheckmarkCircleOutline />,
      colorClass: "bg-blue-50 text-blue-600",
    },
    {
      title: "Real-time Collaboration",
      description:
        "Co-edit documents and discuss tasks with nested threads. Communication lives exactly where the work happens.",
      icon: <IoPeopleOutline />,
      colorClass: "bg-purple-50 text-purple-600",
    },
    {
      title: "Lightning Speed",
      description:
        "Built for speed. Keyboard shortcuts for everything. Search and filter through thousands of tasks in milliseconds.",
      icon: <IoFlashOutline />,
      colorClass: "bg-amber-50 text-amber-600",
    },
    {
      title: "Custom Workflows",
      description:
        "Adapt ProjectHub to your unique process with custom statuses, labels, and automated triggers.",
      icon: <IoLayersOutline />,
      colorClass: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Enterprise Security",
      description:
        "Role-based access control, SSO, and data encryption at rest. Your team's data is secure by default.",
      icon: <IoShieldCheckmarkOutline />,
      colorClass: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Git Integration",
      description:
        "Connect your PRs and commits directly to tasks. Automatically close issues when code is merged.",
      icon: <FiGitBranch />,
      colorClass: "bg-rose-50 text-rose-600",
    },
  ];

  return (
    <div className="min-h-screen font-sans antialiased text-slate-900">
      <header className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
          Everything your team{" "}
          <span className="text-blue-600">needs to ship</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-500">
          Powerful features designed for modern engineering teams. Bring clarity
          to your backlog and speed to your sprints.
        </p>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;
