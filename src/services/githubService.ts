import type { AxiosInstance } from 'axios';

export interface GithubUser {
  id: number;
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

const GITHUB_USER_URL = 'https://api.github.com/users/1';

export async function getGithubUser(
  client?: Pick<AxiosInstance, 'get'>,
): Promise<GithubUser> {
  const axiosClient = client ?? (await import('axios')).default;
  const response = await axiosClient.get<GithubUser>(GITHUB_USER_URL);
  return response.data;
}
