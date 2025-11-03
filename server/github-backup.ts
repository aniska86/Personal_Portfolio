import { Octokit } from '@octokit/rest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

async function getAllFiles(dir: string, baseDir: string = dir): Promise<Array<{path: string, content: string}>> {
  const files: Array<{path: string, content: string}> = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    // Skip node_modules, .git, and other unnecessary directories
    if (item === 'node_modules' || item === '.git' || item === 'dist' || item === '.replit' || item === '.config') {
      continue;
    }

    if (stat.isDirectory()) {
      files.push(...await getAllFiles(fullPath, baseDir));
    } else {
      const relativePath = path.relative(baseDir, fullPath);
      const content = fs.readFileSync(fullPath, 'utf-8');
      files.push({ path: relativePath, content });
    }
  }

  return files;
}

async function backupToGitHub() {
  try {
    console.log('Starting GitHub backup...');
    const octokit = await getUncachableGitHubClient();
    
    // Get authenticated user
    const { data: user } = await octokit.rest.users.getAuthenticated();
    console.log(`Authenticated as: ${user.login}`);
    
    const owner = user.login;
    const repo = 'Personal_Portfolio';
    const branch = 'personal_profile';

    // Check if repository exists, create if it doesn't
    let repoExists = false;
    try {
      await octokit.rest.repos.get({ owner, repo });
      console.log(`Repository ${owner}/${repo} found`);
      repoExists = true;
    } catch (error: any) {
      if (error.status === 404) {
        console.log(`Repository ${owner}/${repo} not found. Creating it...`);
        await octokit.rest.repos.createForAuthenticatedUser({
          name: repo,
          description: 'Personal portfolio website showcasing professional experience, skills, and projects',
          private: false,
          auto_init: true,
        });
        console.log(`Repository ${owner}/${repo} created successfully`);
        // Wait a moment for GitHub to initialize the repository
        await new Promise(resolve => setTimeout(resolve, 2000));
      } else {
        throw error;
      }
    }

    // Get all files from the workspace
    const projectRoot = path.resolve(__dirname, '..');
    const files = await getAllFiles(projectRoot);
    console.log(`Found ${files.length} files to upload`);

    // Get the default branch to create our branch from
    const { data: repoData } = await octokit.rest.repos.get({ owner, repo });
    const defaultBranch = repoData.default_branch;

    // Try to get the branch reference
    let branchExists = false;
    let latestCommitSha: string;

    try {
      const { data: refData } = await octokit.rest.git.getRef({
        owner,
        repo,
        ref: `heads/${branch}`,
      });
      branchExists = true;
      latestCommitSha = refData.object.sha;
      console.log(`Branch ${branch} exists`);
    } catch (error: any) {
      if (error.status === 404) {
        // Branch doesn't exist, get the default branch SHA
        const { data: refData } = await octokit.rest.git.getRef({
          owner,
          repo,
          ref: `heads/${defaultBranch}`,
        });
        latestCommitSha = refData.object.sha;
        console.log(`Branch ${branch} doesn't exist, will create from ${defaultBranch}`);
      } else {
        throw error;
      }
    }

    // Create blobs for all files
    console.log('Creating blobs...');
    const tree = await Promise.all(
      files.map(async (file) => {
        const { data: blob } = await octokit.rest.git.createBlob({
          owner,
          repo,
          content: Buffer.from(file.content).toString('base64'),
          encoding: 'base64',
        });
        return {
          path: file.path,
          mode: '100644' as const,
          type: 'blob' as const,
          sha: blob.sha,
        };
      })
    );

    // Create a tree
    console.log('Creating tree...');
    const { data: newTree } = await octokit.rest.git.createTree({
      owner,
      repo,
      tree,
    });

    // Create a commit
    console.log('Creating commit...');
    const { data: commit } = await octokit.rest.git.createCommit({
      owner,
      repo,
      message: `Portfolio backup - ${new Date().toISOString()}`,
      tree: newTree.sha,
      parents: [latestCommitSha],
    });

    // Update or create the branch reference
    if (branchExists) {
      console.log('Updating branch reference...');
      await octokit.rest.git.updateRef({
        owner,
        repo,
        ref: `heads/${branch}`,
        sha: commit.sha,
      });
    } else {
      console.log('Creating new branch...');
      await octokit.rest.git.createRef({
        owner,
        repo,
        ref: `refs/heads/${branch}`,
        sha: commit.sha,
      });
    }

    console.log(`✓ Successfully backed up to ${owner}/${repo} on branch ${branch}`);
    console.log(`View at: https://github.com/${owner}/${repo}/tree/${branch}`);
    
  } catch (error) {
    console.error('Error backing up to GitHub:', error);
    throw error;
  }
}

backupToGitHub();
