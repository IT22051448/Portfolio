import { motion } from "motion/react";
import CertificationTabs from "../components/ui/CertificationTabs";
import PageHeader from "../components/ui/PageHeader";
import PageWrapper from "../components/ui/PageWrapper";
import {
  softSkillCertifications,
  technicalSkillCertifications,
} from "../data/portfolio";
import { fadeUp, transition } from "../lib/motion";

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Certifications"
        title="Professional and technical certifications"
        description="Credentials earned through LinkedIn Learning, Udemy, and other platforms"
      />

      <PageWrapper className="py-16 lg:py-24">
        <div className="container-main">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={transition.default}
          >
            <CertificationTabs
              softSkills={softSkillCertifications}
              technicalSkills={technicalSkillCertifications}
            />
          </motion.div>
        </div>
      </PageWrapper>
    </>
  );
}
