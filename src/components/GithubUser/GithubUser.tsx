import { useEffect, useState } from 'react';
import { getGithubUser, type GithubUser as GithubUserData } from '../../services/githubService';
import './GithubUser.css';

function GithubUser() {
  const [user, setUser] = useState<GithubUserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchUser() {
      try {
        const userData = await getGithubUser();
        setUser(userData);
      } catch {
        setError('Failed to load GitHub user. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }

    void fetchUser();
  }, []);

  return (
    <section className="github-user">
      <h2 className="github-user__title">GitHub User</h2>

      {isLoading && <p className="github-user__message">Loading...</p>}
      {error && <p className="github-user__message github-user__message--error">{error}</p>}

      {user && (
        <div className="github-user__content">
          <img className="github-user__avatar" src={user.avatar_url} alt={`${user.login} avatar`} />
          <h3 className="github-user__name">{user.name || user.login}</h3>
          <p className="github-user__login">@{user.login}</p>
          {user.bio && <p className="github-user__bio">{user.bio}</p>}
          {user.location && <p className="github-user__location">{user.location}</p>}

          <div className="github-user__stats">
            <span>Repositories: {user.public_repos}</span>
            <span>Followers: {user.followers}</span>
            <span>Following: {user.following}</span>
          </div>

          <a className="github-user__link" href={user.html_url} target="_blank" rel="noreferrer">
            View GitHub Profile
          </a>
        </div>
      )}
    </section>
  );
}

export default GithubUser;
