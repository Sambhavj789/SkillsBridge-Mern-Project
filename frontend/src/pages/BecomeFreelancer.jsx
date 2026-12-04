import styles from "./BecomeFreelancer.module.css";

const BecomeFreelancer = () => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.header}>
          <div>
            <span className={styles.badge}>✦ FREELANCER REGISTRATION</span>

            <h1>Become a Freelancer</h1>

            <p>
              Create your professional profile and start connecting with
              potential clients.
            </p>
          </div>

          <div className={styles.headerIcon}>S</div>
        </div>

        {/* Main Layout */}
        <div className={styles.layout}>
          {/* Form Section */}
          <div className={styles.formCard}>
            <div className={styles.cardHeader}>
              <div>
                <h2>Professional Profile</h2>
                <p>Fill in your details to get started.</p>
              </div>

              <span className={styles.requiredText}>* Required fields</span>
            </div>

            <form>
              {/* Profile Information */}
              <div className={styles.section}>
                <h3>Basic Information</h3>

                <div className={styles.profileUpload}>
                  <div className={styles.avatar}>+</div>

                  <div>
                    <strong>Profile Picture</strong>
                    <p>Upload a professional profile photo.</p>

                    <label className={styles.uploadButton}>
                      Upload Photo
                      <input type="file" accept="image/*" hidden />
                    </label>
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Professional Bio *</label>

                  <textarea
                    rows="3"
                    placeholder="Tell clients about yourself and your experience..."
                  />
                </div>
              </div>

              <div className={styles.divider} />

              {/* Professional Details */}
              <div className={styles.section}>
                <h3>Professional Details</h3>

                <div className={styles.grid}>
                  <div className={styles.field}>
                    <label>Primary Expertise *</label>

                    <input type="text" placeholder="e.g. Web Development" />
                  </div>

                  <div className={styles.field}>
                    <label>Experience *</label>

                    <select defaultValue="">
                      <option value="" disabled>
                        Select experience
                      </option>
                      <option>Less than 1 year</option>
                      <option>1-2 years</option>
                      <option>2-5 years</option>
                      <option>5-10 years</option>
                      <option>10+ years</option>
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label>Hourly Rate (₹) *</label>

                    <input type="number" placeholder="e.g. 500" />
                  </div>

                  <div className={styles.field}>
                    <label>Location *</label>

                    <input type="text" placeholder="e.g. Lucknow, India" />
                  </div>
                </div>
              </div>

              <div className={styles.divider} />

              {/* Skills */}
              <div className={styles.section}>
                <h3>Skills & Technologies</h3>

                <div className={styles.field}>
                  <label>Your Skills *</label>

                  <input type="text" placeholder="Enter your skills..." />

                  <small>Example: React, Node.js, MongoDB, Python</small>
                </div>

                <div className={styles.skills}>
                  <span>
                    React <b>x</b>
                  </span>
                  <span>
                    Node.js <b>×</b>
                  </span>
                  <span>
                    MongoDB <b>×</b>
                  </span>
                  <span>
                    JavaScript <b>×</b>
                  </span>
                </div>
              </div>

              <div className={styles.divider} />

              {/* Portfolio */}
              <div className={styles.section}>
                <div className={styles.sectionHeading}>
                  <div>
                    <h3>Portfolio Projects</h3>
                    <p>Showcase your previous work.</p>
                  </div>

                  <span className={styles.optional}>OPTIONAL</span>
                </div>

                <div className={styles.projectBox}>
                  <div className={styles.field}>
                    <label>Project URL</label>

                    <input type="url" placeholder="https://yourproject.com" />
                  </div>

                  <div className={styles.field}>
                    <label>Project Description</label>

                    <textarea rows="2" placeholder="Describe your project..." />
                  </div>

                  <button type="button" className={styles.addButton}>
                    + Add Another Project
                  </button>
                </div>
              </div>

              <div className={styles.divider} />

              {/* Resume */}
              <div className={styles.section}>
                <div className={styles.sectionHeading}>
                  <div>
                    <h3>Resume / CV</h3>
                    <p>Upload your professional resume.</p>
                  </div>

                  <span className={styles.optional}>OPTIONAL</span>
                </div>

                <label className={styles.resumeUpload}>
                  <div className={styles.resumeIcon}>↑</div>

                  <div>
                    <strong>Upload your resume</strong>
                    <p>PDF format recommended</p>
                  </div>

                  <span className={styles.browseButton}>Browse</span>

                  <input type="file" accept=".pdf" hidden />
                </label>
              </div>

              {/* Footer */}
              <div className={styles.formFooter}>
                <p>
                  By continuing, you agree to SkillsBridge Terms & Conditions.
                </p>

                <button type="button" className={styles.submitButton}>
                  Create Freelancer Profile →
                </button>
              </div>
            </form>
          </div>

          {/* Right Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.promoCard}>
              <span>✦ SKILLSBRIDGE</span>

              <h2>
                Your Skills.
                <br />
                Your Opportunities.
              </h2>

              <p>
                Connect with clients, showcase your expertise and turn your
                skills into meaningful work.
              </p>

              <div className={styles.promoDecoration}>S</div>
            </div>

            <div className={styles.tipsCard}>
              <h3>Build a Strong Profile</h3>

              <div className={styles.tip}>
                <span>01</span>
                <div>
                  <strong>Professional Bio</strong>
                  <p>Tell clients what makes you different.</p>
                </div>
              </div>

              <div className={styles.tip}>
                <span>02</span>
                <div>
                  <strong>Relevant Skills</strong>
                  <p>Highlight your strongest skills.</p>
                </div>
              </div>

              <div className={styles.tip}>
                <span>03</span>
                <div>
                  <strong>Portfolio Projects</strong>
                  <p>Show what you can actually build.</p>
                </div>
              </div>
            </div>

            <div className={styles.trustCard}>
              <span>✓</span>
              <div>
                <strong>Join SkillsBridge</strong>
                <p>Build your professional presence.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BecomeFreelancer;
