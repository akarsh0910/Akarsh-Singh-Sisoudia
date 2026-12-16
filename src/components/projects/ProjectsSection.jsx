import { useEffect, useRef, useState } from "react";
import { projectCategories } from "../../data/projectsData";
import "./projects.css";

const priorityFilters = ["All", "High", "Medium", "Low"];
const priorityOrder = { High: 0, Medium: 1, Low: 2 };

function categoryFromHash() {
  const categoryId = window.location.hash.match(/^#projects\/(.+)$/)?.[1];
  return projectCategories.some((category) => category.id === categoryId)
    ? categoryId
    : null;
}

function syncCategoryHash(categoryId, replace = false) {
  const hash = categoryId ? `#projects/${categoryId}` : "";
  const url = `${window.location.pathname}${window.location.search}${hash}`;
  const method = replace ? "replaceState" : "pushState";
  window.history[method]({ projectsCategory: categoryId }, "", url);
}

function ProjectPreview({ project, categoryId }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (project.previewComponent) {
    const Preview = project.previewComponent;
    return (
      <div className={`projects-preview projects-preview--${categoryId}`}>
        <Preview />
      </div>
    );
  }

  return (
    <div className={`projects-preview projects-preview--${categoryId}`}>
      {project.imageUrl && !imageFailed ? (
        <img
          className="projects-preview__image"
          src={project.imageUrl}
          alt={`${project.title} screenshot`}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="projects-preview__fallback" aria-hidden="true">
          <div className="projects-preview__browser">
            <span />
            <span />
            <span />
            <i>{project.title.toLowerCase().replaceAll(" ", "-")}</i>
          </div>
          <pre>
            <span>01</span> const project = {"{"}
            {"\n"}
            <span>02</span>  focus: <b>&quot;engineering&quot;</b>,
            {"\n"}
            <span>03</span>  build: <b>&quot;thoughtfully&quot;</b>
            {"\n"}
            <span>04</span> {"}"};
          </pre>
          <div className="projects-preview__glow" />
        </div>
      )}
      <span className="projects-preview__caption">PROJECT PREVIEW</span>
    </div>
  );
}

function ProjectCard({ project, categoryId, index, isFront, onFocus }) {
  const linkContent = (url, label) =>
    url ? (
      <a href={url} target="_blank" rel="noopener noreferrer">
        {label} ↗
      </a>
    ) : (
      <span
        className="projects-card__link-disabled"
        aria-disabled="true"
        title={`TODO: Add a ${label === "Live Demo" ? "live demo" : "GitHub repository"} URL in projectsData.js`}
      >
        {label} ↗
      </span>
    );

  return (
    <article
      className={`projects-card${isFront ? " projects-card--front" : ""}`}
      style={{ "--card-index": index }}
      tabIndex={0}
      onFocus={onFocus}
      onMouseEnter={onFocus}
      onClick={onFocus}
    >
      <div className="projects-card__copy">
        <div className="projects-card__eyebrow">
          <span
            className={`projects-priority projects-priority--${project.priority.toLowerCase()}`}
          >
            {project.priority.toUpperCase()} PRIORITY
          </span>
          <span className="projects-card__index">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="projects-card__highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <ul className="projects-card__tech" aria-label="Technology stack">
          {project.tech.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="projects-card__links">
          {linkContent(project.liveUrl, "Live Demo")}
          {linkContent(project.githubUrl, "GitHub Repo")}
        </div>
      </div>
      <ProjectPreview project={project} categoryId={categoryId} />
    </article>
  );
}

function CategoryView({ category, onBack, onSwitch }) {
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [frontProject, setFrontProject] = useState(null);
  const projects = [...category.projects]
    .sort((first, second) => priorityOrder[first.priority] - priorityOrder[second.priority])
    .filter(
      (project) =>
        priorityFilter === "All" || project.priority === priorityFilter,
    );

  return (
    <div className="projects-category-view">
      <div className="projects-category-nav">
        <button
          className="projects-back-button"
          type="button"
          onClick={onBack}
        >
          <span aria-hidden="true">←</span> Back to Doors
        </button>
        <nav className="projects-switcher" aria-label="Project categories">
          {projectCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === category.id ? "is-current" : ""}
              aria-current={item.id === category.id ? "page" : undefined}
              onClick={() => onSwitch(item.id)}
            >
              {item.number}. {item.id === "fullstack" ? "Full Stack" : item.id === "web" ? "Web Dev" : "AI/ML"}
            </button>
          ))}
        </nav>
      </div>

      <header className="projects-category-heading">
        <p>
          CATEGORY {category.number} <span>·</span> SELECTED WORK
        </p>
        <h2>{category.title}</h2>
        <div className="projects-priority-filters" aria-label="Filter by priority">
          {priorityFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={priorityFilter === filter ? "is-current" : ""}
              aria-pressed={priorityFilter === filter}
              onClick={() => setPriorityFilter(filter)}
            >
              {filter === "All" ? "All" : `${filter} Priority`}
            </button>
          ))}
        </div>
      </header>

      <div className="projects-card-stack">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            categoryId={category.id}
            index={index}
            isFront={frontProject === project.title}
            onFocus={() => setFrontProject(project.title)}
          />
        ))}
        {projects.length === 0 && (
          <p className="projects-empty">No projects match this priority.</p>
        )}
      </div>
      <div className="projects-category-exit">
        <button
          className="projects-back-button"
          type="button"
          onClick={onBack}
        >
          <span aria-hidden="true">←</span> Back to Doors
        </button>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(categoryFromHash);
  const [hoveredCategoryId, setHoveredCategoryId] = useState(null);
  const [focusedCategoryId, setFocusedCategoryId] = useState(null);
  const [enteringCategoryId, setEnteringCategoryId] = useState(null);
  const [isDarkTheme, setIsDarkTheme] = useState(() =>
    Boolean(document.querySelector(".dark")),
  );
  const entranceTimer = useRef(null);
  const isDoorActive = Boolean(selectedCategoryId || enteringCategoryId);
  const activeCategoryId = focusedCategoryId || hoveredCategoryId;
  const selectedCategory = projectCategories.find(
    (category) => category.id === selectedCategoryId,
  );

  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return undefined;

    const observer = new MutationObserver(() => {
      setIsDarkTheme(Boolean(root.querySelector(".dark")));
    });
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setSelectedCategoryId(categoryFromHash());
      setEnteringCategoryId(null);
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.clearTimeout(entranceTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!isDoorActive) return undefined;

    const scrollY = window.scrollY;
    const body = document.body;
    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    return () => {
      Object.assign(body.style, previousStyles);
      window.scrollTo(0, scrollY);
    };
  }, [isDoorActive]);

  const enterCategory = (categoryId) => {
    window.clearTimeout(entranceTimer.current);
    setHoveredCategoryId(categoryId);
    setEnteringCategoryId(categoryId);
    syncCategoryHash(categoryId);
    entranceTimer.current = window.setTimeout(() => {
      setSelectedCategoryId(categoryId);
      setEnteringCategoryId(null);
    }, 740);
  };

  const returnToDoors = () => {
    window.clearTimeout(entranceTimer.current);
    syncCategoryHash(null, true);
    setSelectedCategoryId(null);
    setEnteringCategoryId(null);
    setHoveredCategoryId(null);
    setFocusedCategoryId(null);
  };

  const switchCategory = (categoryId) => {
    syncCategoryHash(categoryId, true);
    setSelectedCategoryId(categoryId);
  };

  return (
    <section
      id="work"
      className={`projects-section mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32 lg:px-16${isDarkTheme ? " projects-section--dark" : ""}${enteringCategoryId ? " projects-section--entering" : ""}${selectedCategory ? " projects-section--active" : ""}`}
    >
      {selectedCategory ? (
        <CategoryView
          category={selectedCategory}
          onBack={returnToDoors}
          onSwitch={switchCategory}
        />
      ) : (
        <>
          <div className="projects-header">
            <div>
              <p className="projects-kicker">Selected work · 01—03</p>
              <h2 className="section-title projects-title">Open a door.</h2>
            </div>
            <p className="projects-helper">
              A few things I&apos;ve built, each with a different problem to
              solve. Hover or focus a door to take a look inside.
            </p>
          </div>

          <div
            className={`projects-showcase${activeCategoryId ? " projects-showcase--preview" : ""}`}
            onMouseLeave={() => setHoveredCategoryId(null)}
          >
            {projectCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                tabIndex={0}
                aria-label={`Open door ${category.number}, ${category.title}`}
                aria-expanded={activeCategoryId === category.id}
                className={`projects-door projects-door--${category.id}${activeCategoryId && activeCategoryId !== category.id ? " projects-door--dim" : ""}${enteringCategoryId === category.id ? " projects-door--opening" : ""}`}
                onPointerEnter={() => setHoveredCategoryId(category.id)}
                onFocus={() => setFocusedCategoryId(category.id)}
                onBlur={(event) => {
                  if (
                    !event.currentTarget.parentElement?.contains(
                      event.relatedTarget,
                    )
                  ) {
                    setFocusedCategoryId(null);
                  }
                }}
                onClick={() => enterCategory(category.id)}
              >
                <span className="projects-door__frame" aria-hidden="true">
                  <span className="projects-door__leaf">
                    <span className="projects-door__grain" />
                    <span className="projects-door__panel projects-door__panel--top" />
                    <span className="projects-door__panel projects-door__panel--bottom" />
                    <span className="projects-door__plate">
                      {category.number} <i>•</i> {category.doorLabel}
                    </span>
                    <span className="projects-door__handle">
                      <i />
                      <b />
                    </span>
                    <span className="projects-door__seam" />
                  </span>
                </span>
                <span className="projects-door__caption">
                  <span>DOOR {category.number}</span>
                  <b>{category.title}</b>
                </span>
              </button>
            ))}

            {activeCategoryId && (
              <aside className="projects-summary" aria-live="polite">
                {projectCategories
                  .filter((category) => category.id === activeCategoryId)
                  .map((category) => (
                    <div key={category.id}>
                      <p className="projects-summary__number">
                        {category.number} / {category.title}
                      </p>
                      <h3>{category.tagline}</h3>
                      <ul>
                        {category.summary.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => enterCategory(category.id)}
                      >
                        Click to enter <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  ))}
              </aside>
            )}
          </div>
        </>
      )}
    </section>
  );
}
