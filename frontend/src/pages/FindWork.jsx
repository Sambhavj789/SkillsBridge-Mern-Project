import styles from "./FindWork.module.css";

import { Search, Bookmark, ArrowUpRight, Clock3 } from "lucide-react";
import api from "../api/api";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getBookmarks, toggleBookmark } from "../utils/bookmarks";

const categories = [
  "All",
  "Web Development",
  "UI/UX Design",
  "Mobile Development",
  "Content Writing",
];

function formatPostedDate(createdDate) {
  if (!createdDate) return "Recently";

  const created = new Date(createdDate);
  if (Number.isNaN(created.getTime())) return "Recently";

  const diffMs = Date.now() - created.getTime();
  const minutes = Math.floor(diffMs / (1000 * 60));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

  const days = Math.floor(hours / 24);
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;

  return created.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const FindWork = () => {
  const [projectsData, setProjectsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [query, setQuery] = useSearchParams();
  const searchQuery = query.get("search") || "";
  const categoryQuery = query.get("category") || "All";
  const searchInputRef = useRef(null);
  const [bookmarks, setBookmarks] = useState(getBookmarks);

  const navigate = useNavigate();
  const queryString = query.toString();

  useEffect(() => {
    let ignore = false;

    async function fetchProjects() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams(queryString);
        params.set("page", page);

        const response = await api.get(`/projects?${params.toString()}`);
        if (ignore) return;

        const data = response.data?.data || [];
        const paginationData = response.data?.pagination;

        setProjectsData((prev) => (page === 1 ? data : [...prev, ...data]));
        setHasMoreData(Boolean(paginationData?.hasMoreData));
      } catch (err) {
        if (ignore) return;
        console.log(err);
        setError("Unable to load projects. Please try again.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchProjects();

    return () => {
      ignore = true;
    };
  }, [queryString, page]);

  function handleLoadMoreProjects() {
    if (loading || !hasMoreData) return;
    setPage((prev) => prev + 1);
  }

  function handleSearchQueryChange(e) {
    e?.preventDefault();
    const nextQuery = new URLSearchParams(query);
    const trimmedSearch = (searchInputRef.current?.value || "").trim();

    if (trimmedSearch) {
      nextQuery.set("search", trimmedSearch);
    } else {
      nextQuery.delete("search");
    }

    setPage(1);
    setProjectsData([]);
    setQuery(nextQuery);
  }

  function handleSearchCategoryChange(newCategory) {
    const nextQuery = new URLSearchParams(query);
    if (newCategory === "All") {
      nextQuery.delete("category");
    } else {
      nextQuery.set("category", newCategory);
    }

    setPage(1);
    setProjectsData([]);
    setQuery(nextQuery);
  }

  function handleToggleBookmark(projectId) {
    setBookmarks(toggleBookmark(projectId));
  }

  function handleViewDetails(projectId) {
    navigate(`/project/${projectId}`);
  }

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        {/* Page Heading */}
        <section className={styles.heading}>
          <div>
            <h1>Find Projects</h1>
            <p>Explore opportunities and find your next project.</p>
          </div>
        </section>

        {/* Search */}
        <section className={styles.searchSection}>
          <form className={styles.searchBox} onSubmit={handleSearchQueryChange}>
            <Search size={19} />

            <input
              key={searchQuery}
              ref={searchInputRef}
              type="text"
              placeholder="Search projects, skills or keywords..."
              defaultValue={searchQuery}
            />

            <button type="submit">Search</button>
          </form>
        </section>

        {/* Categories */}
        <section className={styles.categories}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                categoryQuery.toLowerCase() === category.toLowerCase()
                  ? styles.activeCategory
                  : ""
              }
              onClick={() => handleSearchCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </section>

        {/* Projects Heading */}
        <section className={styles.projectsHeader}>
          <div>
            <h2>Available Projects</h2>
            <span>Showing {projectsData.length} projects</span>
          </div>
        </section>

        {error && <p className={styles.errorText}>{error}</p>}

        {/* Project List */}
        <section className={styles.projectList}>
          {projectsData.map((project) => {
            const isBookmarked = bookmarks.includes(project._id);
            const proposalsCount = project.proposals ?? 0;

            return (
              <article className={styles.projectCard} key={project._id}>
                <div className={styles.cardMain}>
                  <div className={styles.cardTop}>
                    <span className={styles.category}>{project.category}</span>

                    {project.featured && (
                      <span className={styles.featured}>Featured</span>
                    )}
                  </div>

                  <h3>{project.title}</h3>

                  <p className={styles.description}>{project.description}</p>

                  <div className={styles.skills}>
                    {project.requiredSkills?.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <div className={styles.projectMeta}>
                    <span>
                      <Clock3 size={14} />
                      {formatPostedDate(project.createdAt)}
                    </span>

                    <span>
                      {proposalsCount}{" "}
                      {proposalsCount === 1 ? "proposal" : "proposals"}
                    </span>
                  </div>
                </div>

                <div className={styles.cardSide}>
                  <button
                    type="button"
                    className={styles.bookmark}
                    aria-label={
                      isBookmarked ? "Remove bookmark" : "Bookmark project"
                    }
                    aria-pressed={isBookmarked}
                    onClick={() => handleToggleBookmark(project._id)}
                  >
                    <Bookmark
                      size={19}
                      fill={isBookmarked ? "currentColor" : "none"}
                    />
                  </button>

                  <div className={styles.budget}>
                    <span>Budget</span>
                    <strong>
                      {typeof project.budget === "number"
                        ? `₹${project.budget.toLocaleString("en-IN")}`
                        : project.budget}
                    </strong>
                    <small>Fixed Price</small>
                  </div>

                  <button
                    type="button"
                    className={styles.viewBtn}
                    onClick={() => handleViewDetails(project._id)}
                  >
                    View Details
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {!loading && !error && projectsData.length === 0 && (
          <p className={styles.emptyText}>
            No projects found. Try a different search or category.
          </p>
        )}

        {hasMoreData && (
          <div className={styles.pagination}>
            <button
              type="button"
              onClick={handleLoadMoreProjects}
              disabled={loading}
            >
              {loading ? "Loading..." : "Load More Projects"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default FindWork;
