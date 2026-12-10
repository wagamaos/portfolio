// GitHub-Powered Portfolio Components (About Profile, Projects Filter, and /projects/:name Detail View)
const { useState, useEffect } = React;

const GITHUB_USERNAME = 'wagamaos';

function getProjectSlugFromHash() {
  const hash = window.location.hash || '';
  const match = hash.match(/^#\/projects\/([^/?#]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

// --- 1. ABOUT SECTION: GITHUB PROFILE (AVATAR, BIO, FOLLOWERS) ---
function AboutGitHubProfile() {
  const { data: profile, loading, error } = window.useFetch(
    `https://api.github.com/users/${GITHUB_USERNAME}`
  );

  if (loading) {
    return (
      <div className="gh-profile-card gh-state-box" role="status" aria-live="polite">
        <span className="gh-spinner" aria-hidden="true" />
        <span>Loading GitHub profile…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="gh-profile-card gh-error-box" role="alert">
        Unable to load GitHub profile ({error}).
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="gh-profile-card">
      <img
        className="gh-profile-avatar"
        src={profile.avatar_url}
        alt={`${profile.name || profile.login}'s GitHub avatar`}
        width="76"
        height="76"
      />
      <div className="gh-profile-info">
        <div className="gh-profile-top">
          <h3>{profile.name || profile.login}</h3>
          <a
            className="gh-handle"
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            @{profile.login} ↗
          </a>
        </div>
        <p className="gh-profile-bio">
          {profile.bio || 'Cybersecurity student and web developer building interactive web projects.'}
        </p>
        <div className="gh-profile-stats">
          <span className="gh-stat-pill">
            <strong>{profile.followers ?? 0}</strong> Followers
          </span>
          <span className="gh-stat-pill">
            <strong>{profile.following ?? 0}</strong> Following
          </span>
          <span className="gh-stat-pill">
            <strong>{profile.public_repos ?? 0}</strong> Public Repos
          </span>
        </div>
      </div>
    </div>
  );
}

// --- 2. PROJECT DETAIL VIEW (/projects/:name) ---
function ProjectDetail({ repoName, onBack }) {
  const {
    data: repo,
    loading: repoLoading,
    error: repoError,
  } = window.useFetch(
    `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(repoName)}`
  );

  const {
    data: commits,
    loading: commitsLoading,
    error: commitsError,
  } = window.useFetch(
    `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(repoName)}/commits?per_page=3`
  );

  return (
    <div className="gh-detail-view" aria-live="polite">
      <div className="gh-detail-topbar">
        <button type="button" className="pill-btn pill-btn-outline" onClick={onBack}>
          ← Back to Projects
        </button>
        <span className="gh-route-badge">/projects/{repoName}</span>
      </div>

      {repoLoading && (
        <div className="gh-state-box">
          <span className="gh-spinner" aria-hidden="true" />
          <span>Loading repository details…</span>
        </div>
      )}

      {repoError && (
        <div className="gh-error-box" role="alert">
          Could not load repository info: {repoError}
        </div>
      )}

      {repo && !repoLoading && !repoError && (
        <article className="gh-detail-card">
          <div className="gh-detail-header">
            <div>
              <p className="section-kicker">{repo.full_name}</p>
              <h3>{repo.name}</h3>
            </div>
            <div className="gh-detail-actions">
              {repo.homepage && (
                <a
                  className="pill-btn pill-btn-primary"
                  href={repo.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Site ↗
                </a>
              )}
              <a
                className="pill-btn pill-btn-outline"
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub ↗
              </a>
            </div>
          </div>

          <p className="gh-detail-desc">
            {repo.description || 'No description provided for this repository.'}
          </p>

          <div className="gh-detail-meta">
            <span className="gh-stat-pill">Language: <strong>{repo.language || 'Mixed'}</strong></span>
            <span className="gh-stat-pill">★ <strong>{repo.stargazers_count ?? 0}</strong> Stars</span>
            <span className="gh-stat-pill">⑂ <strong>{repo.forks_count ?? 0}</strong> Forks</span>
            <span className="gh-stat-pill">Branch: <strong>{repo.default_branch}</strong></span>
            <span className="gh-stat-pill">
              Updated: <strong>{new Date(repo.updated_at).toLocaleDateString()}</strong>
            </span>
          </div>

          <div className="gh-commits-section">
            <h4>Last 3 Commits</h4>
            {commitsLoading && (
              <div className="gh-state-box">
                <span className="gh-spinner" aria-hidden="true" />
                <span>Loading recent commits…</span>
              </div>
            )}
            {commitsError && (
              <div className="gh-error-box" role="alert">
                Could not load commits: {commitsError}
              </div>
            )}
            {Array.isArray(commits) && !commitsLoading && !commitsError && (
              commits.length === 0 ? (
                <p className="gh-empty">No commits found in this repository.</p>
              ) : (
                <ul className="gh-commit-list">
                  {commits.slice(0, 3).map((item) => {
                    const msg = (item.commit && item.commit.message ? item.commit.message : 'Commit')
                      .split('\n')[0];
                    const author = (item.commit && item.commit.author && item.commit.author.name) || 'Unknown';
                    const date = item.commit && item.commit.author && item.commit.author.date
                      ? new Date(item.commit.author.date).toLocaleDateString()
                      : '';
                    return (
                      <li key={item.sha} className="gh-commit-item">
                        <div className="gh-commit-main">
                          <span className="gh-commit-msg">{msg}</span>
                          <span className="gh-commit-meta">
                            {author}{date ? ` · ${date}` : ''}
                          </span>
                        </div>
                        <a
                          className="gh-commit-sha"
                          href={item.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.sha.slice(0, 7)}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )
            )}
          </div>
        </article>
      )}
    </div>
  );
}

// --- 3. PROJECTS LIST + LANGUAGE FILTER + DETAIL ROUTER ---
function GitHubProjectsSection() {
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [activeRepo, setActiveRepo] = useState(getProjectSlugFromHash);

  const { data: repos, loading, error } = window.useFetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`
  );

  useEffect(() => {
    function handleHashChange() {
      setActiveRepo(getProjectSlugFromHash());
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  function openProjectDetail(name) {
    window.location.hash = `#/projects/${encodeURIComponent(name)}`;
    setActiveRepo(name);
  }

  function closeProjectDetail() {
    window.location.hash = '#work';
    setActiveRepo(null);
  }

  if (activeRepo) {
    return <ProjectDetail repoName={activeRepo} onBack={closeProjectDetail} />;
  }

  if (loading) {
    return (
      <div className="gh-state-box" role="status" aria-live="polite">
        <span className="gh-spinner" aria-hidden="true" />
        <span>Loading repositories from GitHub API…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="gh-error-box" role="alert">
        Could not load GitHub repositories: {error}
      </div>
    );
  }

  const repoList = Array.isArray(repos) ? repos : [];
  const languages = ['All', ...Array.from(new Set(repoList.map(r => r.language).filter(Boolean)))];
  const filteredRepos = selectedLanguage === 'All'
    ? repoList
    : repoList.filter(r => r.language === selectedLanguage);

  return (
    <div className="gh-repos-wrapper">
      <div className="gh-repos-toolbar">
        <div className="gh-filter-bar" role="group" aria-label="Filter repositories by language">
          {languages.map((lang) => (
            <button
              key={lang}
              type="button"
              className={`gh-filter-pill ${selectedLanguage === lang ? 'active' : ''}`}
              aria-pressed={selectedLanguage === lang}
              onClick={() => setSelectedLanguage(lang)}
            >
              {lang}
            </button>
          ))}
        </div>
        <span className="gh-repo-count">
          Showing {filteredRepos.length} of {repoList.length} repositories
        </span>
      </div>

      {filteredRepos.length === 0 ? (
        <p className="gh-empty">No repositories match the selected language.</p>
      ) : (
        <div className="work-grid gh-repo-grid">
          {filteredRepos.map((repo, index) => (
            <article key={repo.id} className="project-card gh-repo-card">
              <div className="project-card-header">
                <span className="project-idx">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-badge">{repo.language || 'Repository'}</span>
              </div>
              <h3>{repo.name}</h3>
              <p>{repo.description || 'GitHub repository by Wang Yi Heng.'}</p>
              <div className="gh-repo-stats">
                <span>★ {repo.stargazers_count ?? 0}</span>
                <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
              </div>
              <div className="project-actions">
                <button
                  type="button"
                  className="pill-btn pill-btn-primary"
                  onClick={() => openProjectDetail(repo.name)}
                >
                  Details &amp; Commits →
                </button>
                <a
                  className="pill-btn pill-btn-outline"
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

const aboutRoot = document.getElementById('github-about-root');
if (aboutRoot) {
  ReactDOM.createRoot(aboutRoot).render(<AboutGitHubProfile />);
}

const projectsRoot = document.getElementById('github-projects-root');
if (projectsRoot) {
  ReactDOM.createRoot(projectsRoot).render(<GitHubProjectsSection />);
}
