import React, { useState } from "react";
import styles from "./Register.module.css";

const Register = () => {
  return (
    <div className={styles.registerPage}>
      {/* Left Side */}
      <div className={styles.leftPanel}>
        <div className={styles.leftContent}>
          <div className={styles.illustration}>
            <div className={styles.imageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
                alt="Workora community"
              />
            </div>

            <div className={styles.floatingCard}>
              <span className={styles.cardIcon}>✓</span>
              <div>
                <h4>Find Your Next Opportunity</h4>
                <p>Connect. Collaborate. Grow.</p>
              </div>
            </div>
          </div>

          <div className={styles.leftText}>
            <h1>
              Your Next Big
              <br />
              Opportunity Starts <span>Here.</span>
            </h1>

            <p>
              Join a community where great ideas meet great talent. Find
              projects, connect with professionals and get work done.
            </p>
          </div>

          <div className={styles.leftFooter}>
            <span>10K+ Freelancers</span>
            <span>•</span>
            <span>5K+ Projects</span>
            <span>•</span>
            <span>98% Satisfaction</span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className={styles.rightPanel}>
        <div className={styles.formContainer}>
          <div className={styles.topText}>
            <p>
              Already have an account?
              <a href="/login"> Log in</a>
            </p>
          </div>

          <div className={styles.formHeader}>
            <span className={styles.formBadge}>GET STARTED</span>

            <h2>Create your account</h2>

            <p>Join Workora and start your journey today.</p>
          </div>

          <form>
            {/* Full Name */}
            <div className={styles.formGroup}>
              <label htmlFor="name">Full Name</label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Email */}
            <div className={styles.formGroup}>
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>

            {/* Password */}
            <div className={styles.formGroup}>
              <label htmlFor="password">Password</label>

              <div className={styles.passwordWrapper}>
                <input
                  id="password"
                  name="password"
                  placeholder="Create a strong password"
                  minLength={8}
                  required
                />

                <button type="button" className={styles.showPassword}>
                  {"Show"}
                </button>
              </div>

              <span className={styles.helperText}>
                Use at least 8 characters.
              </span>
            </div>

            {/* Confirm Password */}
            <div className={styles.formGroup}>
              <label htmlFor="confirmPassword">Confirm Password</label>

              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                minLength={8}
                required
              />
            </div>

            {/* Submit */}
            <button type="submit" className={styles.submitBtn}>
              Create Account
              <span>→</span>
            </button>
          </form>

          <p className={styles.bottomText}>
            By joining SkillsBridge, you're taking the first step towards better
            opportunities.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
