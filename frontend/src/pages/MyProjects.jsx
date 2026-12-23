import styles from "./MyProjects.module.css";
import AddProjectModel from "../components/AddProjectModel";
import { useEffect, useState } from "react";
import api from "../api/api";

function formatDeadline(deadline) {
  if (!deadline) return "N/A";
  const date = new Date(deadline);
  if (Number.isNaN(date.getTime())) return deadline;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const stats = [
  {
    label: "Total Projects",
    value: 3,
    icon: "▦",
    color: "purple",
  },
  {
    label: "Pending",
    value: 1,
    icon: "◷",
    color: "orange",
  },
  {
    label: "In Progress",
    value: 1,
    icon: "↗",
    color: "blue",
  },
  {
    label: "Completed",
    value: 1,
    icon: "✓",
    color: "green",
  },
];

function MyProjects() {
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [projects, setProjects] = useState([]);

  async function getProjectsData() {
    try {
      const response = await api.get("/projects/my-projects");
      console.log(response);
      if (response.data.success) {
        setProjects(response.data?.data);
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getProjectsData();
  }, []);

  function getProfileUrl(url) {
    const IMAGE_URL = `${import.meta.env.VITE_API_URL}/uploads/${url}`;
    return IMAGE_URL;
  }

  async function handleAcceptProposal(proposalId, freelancerId) {
    try {
      const response = await api.post("/projects/accept", {
        proposalId,
        freelancerId,
      });
      if (response.data?.success) {
        alert("Project Accepted Successfully");
      }
    } catch (err) {
      console.log(err);
      alert("Error Accepting Proposal");
    }
  }

  async function handleMarkProjectComplete(projectId) {
    try {
      const response = await api.post("/projects/mark-complete", { projectId });
      console.log(response);
    } catch (err) {
      console.log(err);
      alert("Some Error Occured");
    }
  }

  return (
    <div className={styles.page}>
      {isModelOpen && (
        <AddProjectModel
          isModelOpen={isModelOpen}
          setIsModelOpen={setIsModelOpen}
        />
      )}

      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.pageHeader}>
          <div>
            <span className={styles.eyebrow}>CLIENT DASHBOARD</span>
            <h1>My Projects</h1>
            <p>
              Manage your projects, review proposals and hire talented
              freelancers.
            </p>
          </div>

          <button
            className={styles.uploadBtn}
            onClick={() => setIsModelOpen(true)}
          >
            <span>+</span> Upload New Project
          </button>
        </div>

        {/* Stats */}
        <div className={styles.statsGrid}>
          {stats.map((stat) => (
            <div className={styles.statCard} key={stat.label}>
              <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                {stat.icon}
              </div>

              <div>
                <p>{stat.label}</p>
                <h2>{stat.value}</h2>
              </div>
            </div>
          ))}
        </div>

        {/* Projects Section */}
        <div className={styles.projectsSection}>
          <div className={styles.sectionTop}>
            <div>
              <h2>Your Projects</h2>
              <p>3 projects posted by you</p>
            </div>

            <div className={styles.applicantSummary}>
              <span className={styles.applicantIcon}>♙</span>3 Total Applicants
            </div>
          </div>

          {/* Filters - UI Only */}
          <div className={styles.filters}>
            <button className={styles.activeFilter}>All Projects</button>
            <button>Pending</button>
            <button>In Progress</button>
            <button>Completed</button>
          </div>

          {/* Project List */}
          <div className={styles.projectList}>
            {projects.map((project) => {
              const acceptedApplicant = project.applicants.find(
                (applicant) => applicant.status === "accept",
              );

              return (
                <div className={styles.projectCard} key={project._id}>
                  {/* Project Header */}
                  <div className={styles.projectHeader}>
                    <div className={styles.projectTitleArea}>
                      <div className={styles.projectIcon}>▦</div>

                      <div>
                        <h3>{project.title}</h3>
                        <span className={styles.category}>
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`${styles.status} ${
                        styles[project.status.replace("-", "")]
                      }`}
                    >
                      {project.status === "in-progress"
                        ? "In Progress"
                        : project.status.charAt(0).toUpperCase() +
                          project.status.slice(1)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className={styles.description}>{project.description}</p>

                  {/* Skills */}
                  <div className={styles.skills}>
                    {project.requiredSkills.map((skill, index) => (
                      <span key={index}>{skill}</span>
                    ))}
                  </div>

                  {/* Project Details */}
                  <div className={styles.projectDetails}>
                    <div>
                      <span>Budget</span>
                      <strong>₹{project.budget.toLocaleString("en-IN")}</strong>
                    </div>

                    <div>
                      <span>Deadline</span>
                      <strong>{formatDeadline(project.deadline)}</strong>
                    </div>

                    <div>
                      <span>Proposals</span>
                      <strong>{project.applicants.length} Applicants</strong>
                    </div>
                  </div>

                  {/* Applicants */}
                  <div className={styles.projectFooter}>
                    <button className={styles.viewApplicantsBtn}>
                      <span>♙</span>
                      View Applicants ({project.applicants.length})
                      <span>⌄</span>
                    </button>

                    {acceptedApplicant && (
                      <div className={styles.acceptedApplicantContainer}>
                        <span className={styles.hiredText}>
                          ✓ Freelancer Hired
                        </span>

                        {project.status != "completed" && (
                          <button
                            className={styles.markCompleteButton}
                            onClick={() =>
                              handleMarkProjectComplete(project._id)
                            }
                          >
                            Mark Completed
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Applicants List */}
                  <div className={styles.applicantsSection}>
                    <div className={styles.applicantsHeader}>
                      <h4>Project Applicants</h4>
                      <span>{project.applicants.length} Applications</span>
                    </div>

                    {project.applicants.length === 0 ? (
                      <div className={styles.emptyApplicants}>
                        <div>♙</div>
                        <h4>No applicants yet</h4>
                        <p>
                          Freelancers who apply for this project will appear
                          here.
                        </p>
                      </div>
                    ) : (
                      <div className={styles.applicantList}>
                        {project.applicants.map((applicant) => (
                          <div
                            className={styles.applicantCard}
                            key={applicant._id}
                          >
                            <div className={styles.applicantTop}>
                              <div className={styles.applicantProfile}>
                                <img
                                  src={getProfileUrl(
                                    applicant.freelancer.profilePic,
                                  )}
                                  alt={applicant.freelancer.name}
                                />

                                <div>
                                  <h4>{applicant.freelancer.name}</h4>

                                  <p>{applicant.freelancer.expertise}</p>

                                  <small>
                                    {applicant.freelancer.experience}
                                    {" · "}
                                    {applicant.freelancer.location}
                                  </small>
                                </div>
                              </div>

                              <div className={styles.bidInfo}>
                                <span>Proposed Budget</span>
                                <strong>
                                  ₹{applicant.bidAmount.toLocaleString("en-IN")}
                                </strong>
                                <small>{applicant.completeDays} Days</small>
                              </div>
                            </div>

                            <div className={styles.proposalText}>
                              <span>PROPOSAL</span>
                              <p>{applicant.proposalText}</p>
                            </div>

                            <div className={styles.applicantFooter}>
                              <span
                                className={`${styles.applicantStatus} ${
                                  styles[applicant.status]
                                }`}
                              >
                                {applicant.status === "accept"
                                  ? "Accepted"
                                  : "Pending"}
                              </span>

                              {applicant.status === "pending" && (
                                <button
                                  className={styles.acceptBtn}
                                  onClick={() =>
                                    handleAcceptProposal(
                                      applicant._id,
                                      applicant.freelancer._id,
                                    )
                                  }
                                >
                                  ✓ Accept Applicant
                                </button>
                              )}

                              {applicant.status === "accept" && (
                                <span className={styles.acceptedLabel}>
                                  ✓ Selected for this project
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyProjects;
