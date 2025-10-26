const fs = require('fs');
const path = require('path');

/**
 * Custom semantic-release plugin to sync version to app.json
 */
const syncVersionPlugin = {
  prepare: async (_, { nextRelease, logger }) => {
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

/**
 * Semantic Release configuration for mobile app
 * @type {import('semantic-release').GlobalConfig}
 */
module.exports = {
  branches: ['main'],
  repositoryUrl: 'https://github.com/miskoune/killerparty',
  tagFormat: 'killerparty-mobile@v${version}',
  plugins: [
    '@semantic-release/commit-analyzer',
    '@semantic-release/release-notes-generator',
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
          'chore(release): ${nextRelease.version}\n\n${nextRelease.notes}',
      },
    ],
    '@semantic-release/github',
  ],
};
