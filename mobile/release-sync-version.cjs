const fs = require('fs');
const path = require('path');

module.exports = {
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
