'use strict';

const profileStatus = document.querySelector('#github-status');
const refreshProfile = document.querySelector('#github-refresh');

async function loadGitHubProfile() {
  if (refreshProfile.getAttribute('aria-disabled') === 'true') return;

  refreshProfile.setAttribute('aria-disabled', 'true');
  profileStatus.textContent = 'Loading GitHub stats…';

  try {
    const response = await fetch('https://api.github.com/users/balgassimu-byte', {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error('GitHub profile request failed.');

    const { public_repos: repositories, followers } = await response.json();
    if (!Number.isInteger(repositories) || !Number.isInteger(followers)) {
      throw new Error('GitHub profile stats were missing.');
    }

    profileStatus.textContent =
      `Public repositories: ${repositories.toLocaleString()}. Followers: ${followers.toLocaleString()}.`;
  } catch {
    profileStatus.textContent = 'GitHub stats are unavailable right now. Try refreshing or visit my profile.';
  } finally {
    refreshProfile.removeAttribute('aria-disabled');
  }
}

profileStatus.hidden = false;
document.querySelector('#github-controls').hidden = false;
refreshProfile.addEventListener('click', loadGitHubProfile);
loadGitHubProfile();
