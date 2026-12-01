import { PROJECT_EXPECTATIONS } from "@/lib/site/copy";

/**
 * PLAT-674: the one "project roles, not long-term jobs" notice, shared by /ai-training, /ugc-work and
 * /find-projects so the wording never drifts between pages.
 */
export function ProjectNotice() {
  return (
    <p className="expectation project-notice" data-notice="project-roles">
      {PROJECT_EXPECTATIONS}
    </p>
  );
}
