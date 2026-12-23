import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  ArrowUpRight,
  BriefcaseBusiness,
  BadgeCheck,
} from "lucide-react";

import styles from "./FindTalent.module.css";
import api from "../api/api";

const categories = [
  "All Talent",
  "Web Development",
  "UI/UX Design",
  "Graphic Design",
  "Content Writing",
  "Digital Marketing",
];

function FindTalent() {
  const [freelancerData, setFreelancerData] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getFreelancers() {
    try {
      setLoading(true);
      const response = await api.get("/freelancer");
      setFreelancerData(response.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  function getProfileImageUrl(profilePicUrl) {
    if (!profilePicUrl) return "";
    return `${import.meta.env.VITE_API_URL}/uploads/${profilePicUrl}`;
  }

  useEffect(() => {
    getFreelancers();
  }, []);

  return (
    <>
      <main className={styles.page}>
        <div className={styles.container}>
          <section className={styles.hero}>
            <span className={styles.eyebrow}>FIND THE RIGHT PEOPLE</span>

            <h1>
              Find talent for your <span>next project.</span>
            </h1>

            <p>
              Discover skilled freelancers and connect with people who can bring
              your ideas to life.
            </p>

            <div className={styles.searchBox}>
              <Search size={19} />
              <input
                type="text"
                placeholder="Search by name, skill or expertise..."
              />
              <button type="button">Search</button>
            </div>

            <div className={styles.popularSearches}>
              <span>Popular:</span>
              <button>React Developer</button>
              <button>UI/UX Designer</button>
              <button>WordPress</button>
            </div>
          </section>

          <section className={styles.talentSection}>
            <div className={styles.sectionHeader}>
              <div>
                <h2>Explore talent</h2>
                <p>Find professionals for every kind of work.</p>
              </div>

              <span className={styles.resultCount}>
                {freelancerData.length} freelancers
              </span>
            </div>

            <div className={styles.filters}>
              {categories.map((category, index) => (
                <button
                  key={category}
                  className={`${styles.filterButton} ${
                    index === 0 ? styles.activeFilter : ""
                  }`}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>

            {loading && (
              <p className={styles.loadingText}>Loading freelancers...</p>
            )}

            <div className={styles.freelancerList}>
              {freelancerData.map((freelancer) => (
                <article className={styles.freelancerCard} key={freelancer._id}>
                  <div className={styles.profileTop}>
                    <div className={styles.avatar}>
                      {freelancer.profilePic ? (
                        <img
                          src={getProfileImageUrl(freelancer.profilePic)}
                          alt={`${freelancer.user?.name || "Freelancer"}'s profile image`}
                        />
                      ) : (
                        <span>
                          {(freelancer.user?.name || "F")
                            .charAt(0)
                            .toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className={styles.profileInfo}>
                      <div className={styles.nameRow}>
                        <h3>{freelancer.user?.name}</h3>
                        <BadgeCheck size={17} className={styles.verified} />
                      </div>

                      <p className={styles.role}>{freelancer.expertise}</p>

                      <div className={styles.location}>
                        <MapPin size={14} />
                        {freelancer.location || "N/A"}
                      </div>
                    </div>

                    <Link
                      to={`/freelancer/${freelancer._id}`}
                      className={styles.profileArrow}
                      aria-label="View freelancer"
                    >
                      <ArrowUpRight size={19} />
                    </Link>
                  </div>

                  <p className={styles.bio}>{freelancer.bio}</p>

                  <div className={styles.skills}>
                    {freelancer.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <div className={styles.cardFooter}>
                    <div className={styles.stats}>
                      <span>
                        <BriefcaseBusiness size={15} />
                        {freelancer.projects?.length} projects
                      </span>

                      <span>
                        <BriefcaseBusiness size={15} />
                        Experience: {freelancer.experience}
                      </span>
                      
                    </div>

                    <div className={styles.actions}>
                      <strong>₹{freelancer.hourlyRate}/ hr</strong>
                      <Link
                        to={`/freelancer/${freelancer._id}`}
                        className={styles.viewButton}
                      >
                        View Profile
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default FindTalent;
