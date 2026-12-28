const path = require('path');

module.exports = {
  branches: ['main'],
  extends: 'semantic-release-monorepo',
  repositoryUrl: 'https://github.com/ArthurJCQ/KillerAPI',
  tagFormat: 'killerparty-mobile@v${version}',
  plugins: [
    ['@semantic-release/commit-analyzer', { preset: 'conventionalcommits' }],
    [
      '@semantic-release/release-notes-generator',
      { preset: 'conventionalcommits' },
    ],
    ['@semantic-release/changelog', { changelogFile: 'CHANGELOG.md' }],
    '@semantic-release/npm',
    path.join(__dirname, 'release-sync-version.cjs'),
    [
      '@semantic-release/git',
      {
        assets: [
          'package.json',
          'package-lock.json',
          'app.json',
          'CHANGELOG.md',
        ],
        message:
          'chore(release): killerparty mobile version ${nextRelease.version}\n\n${nextRelease.notes}',
      },
    ],
    '@semantic-release/github',
  ],
};
