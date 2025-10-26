const fs = require('fs');
const path = require('path');

const syncVersionPlugin = {
  prepare: async (_pluginConfig, context) => {
    const { nextRelease, logger } = context;

    try {
      const appJsonPath = path.join(__dirname, 'app.json');
      const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));

      const oldVersion = appJson.expo.version;
      appJson.expo.version = nextRelease.version;

      fs.writeFileSync(appJsonPath, JSON.stringify(appJson, null, 2) + '\n');

      logger.log(`✓ Synced version: ${oldVersion} → ${nextRelease.version}`);
    } catch (error) {
      logger.error('✗ Error syncing version:', error.message);
      throw error;
    }
  },
};

module.exports = {
  branches: ['main'],
  repositoryUrl: 'https://github.com/miskoune/killerparty',
  tagFormat: 'killerparty-mobile@v${version}',
  plugins: [
    [
      '@semantic-release/commit-analyzer',
      {
        preset: 'conventionalcommits',
        releaseRules: [
          { type: 'chore', release: 'patch' },
          { type: 'docs', release: 'patch' },
          { type: 'refactor', release: 'patch' },
          { type: 'build', release: 'patch' },
          { type: 'ci', release: 'patch' },
        ],
      },
    ],
    [
      '@semantic-release/release-notes-generator',
      { preset: 'conventionalcommits' },
    ],
    [
      '@semantic-release/changelog',
      {
        changelogFile: 'CHANGELOG.md',
      },
    ],
    '@semantic-release/npm',
    syncVersionPlugin,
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
