import test from 'node:test';
import assert from 'node:assert/strict';
import { getGithubUser } from './githubService.ts';

test('requests GitHub user 1 and returns the response data', async () => {
  let requestedUrl = '';
  const expectedUser = { id: 1825798, login: '1', name: 'Michael Balaban' };
  const client = {
    get: async (url) => {
      requestedUrl = url;
      return { data: expectedUser };
    },
  };

  const user = await getGithubUser(client);

  assert.equal(requestedUrl, 'https://api.github.com/users/1');
  assert.deepEqual(user, expectedUser);
});

test('propagates request errors', async () => {
  const requestError = new Error('Network error');
  const client = {
    get: async () => {
      throw requestError;
    },
  };

  await assert.rejects(getGithubUser(client), requestError);
});
