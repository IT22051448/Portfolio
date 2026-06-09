import { motion } from "motion/react";
import PageHeader from "../components/ui/PageHeader";
import PageWrapper from "../components/ui/PageWrapper";
import ProjectTabs from "../components/ui/ProjectTabs";
import { academicProjects, personalProjects } from "../data/portfolio";
import { fadeUp, transition } from "../lib/motion";

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Academic and personal software projects"
        description="A selection of projects showing my experience with frontend development, microservices, APIs, real-time features, architecture analysis, testing, containerisation, and deployment."
      />

      <PageWrapper className="py-16 lg:py-24">
        <div className="container-main">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={transition.default}
          >
            <ProjectTabs academic={academicProjects} personal={personalProjects} />
          </motion.div>
        </div>
      </PageWrapper>
    </>
  );
}
