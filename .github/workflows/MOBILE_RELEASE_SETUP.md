# Mobile Release Workflow Setup Guide

This GitHub Actions workflow automates the mobile app release process for your React Native + Expo application.

## Features

- **Automatic Version Bumping**: Analyzes commit messages to determine version bump (major, minor, patch)
- **Semantic Versioning**: Follows conventional commit standards
- **Dual Platform Builds**: Builds both iOS and Android apps using EAS
- **Automated Tagging**: Creates git tags for each release
- **Changelog Generation**: Automatically generates release notes
- **GitHub Releases**: Creates releases on GitHub with changelogs
- **Optional Store Submission**: Can submit to App Store and Google Play

## How It Works

### Automatic Triggers

The workflow triggers automatically when:
- New commits are pushed to the `main` branch
- Changes are detected in the `mobile/` directory

### Version Bump Logic

The workflow analyzes commit messages to determine the version bump:

| Commit Type | Version Bump | Example |
|-------------|--------------|---------|
| `feat!:` or `BREAKING CHANGE:` | **Major** (1.0.0 → 2.0.0) | Breaking changes |
| `feat:` | **Minor** (1.0.0 → 1.1.0) | New features |
| `fix:`, `chore:`, etc. | **Patch** (1.0.0 → 1.0.1) | Bug fixes, updates |

### Manual Triggers

You can also manually trigger the workflow from GitHub Actions tab with options to:
- Choose version bump type (auto, patch, minor, major)
- Optionally submit to app stores

## Setup Instructions

### 1. Configure Expo Token

You need to add your Expo authentication token as a GitHub secret:

1. Get your Expo token:
   ```bash
   npx expo login
   npx eas whoami
   npx expo token:create
   ```

2. Add to GitHub:
   - Go to your repository settings
   - Navigate to **Secrets and variables** > **Actions**
   - Click **New repository secret**
   - Name: `EXPO_TOKEN`
   - Value: Your Expo token

### 2. Configure EAS Build

Ensure your `mobile/eas.json` is properly configured (already set up in your project):

```json
{
  "cli": {
    "version": ">= 14.1.3",
    "appVersionSource": "remote"
  },
  "build": {
    "production": {
      "autoIncrement": true
    }
  }
}
```

### 3. Optional: App Store Submission

If you want to enable automatic submission to app stores, you need to configure additional credentials:

#### For Google Play (Android)

1. Create a service account in Google Play Console
2. Download the JSON key file
3. Add as GitHub secret: `GOOGLE_SERVICE_ACCOUNT_KEY`

#### For App Store (iOS)

1. Create an App Store Connect API key
2. Add these secrets to GitHub:
   - `APPLE_ID`
   - `APPLE_APP_SPECIFIC_PASSWORD`
   - `APPLE_TEAM_ID`

#### Configure in EAS

Update your `mobile/eas.json`:

```json
{
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./google-service-account.json"
      },
      "ios": {
        "appleId": "your-apple-id@example.com",
        "ascAppId": "your-app-id",
        "appleTeamId": "your-team-id"
      }
    }
  }
}
```

### 4. Optional: Expo Account Name

If you want the completion notification to include a direct link to builds:

- Add secret: `EXPO_ACCOUNT` with your Expo account name

## Usage

### Automatic Release (Recommended)

Simply push your commits to the `main` branch:

```bash
git add .
git commit -m "feat: add new game mode"
git push origin main
```

The workflow will:
1. Detect the feature commit
2. Bump minor version (e.g., 1.0.0 → 1.1.0)
3. Update `package.json` and `app.json`
4. Create a git tag
5. Build iOS and Android apps
6. Create a GitHub release

### Manual Release

1. Go to **Actions** tab in GitHub
2. Select **Mobile App Release** workflow
3. Click **Run workflow**
4. Choose options:
   - Version bump type: `auto`, `patch`, `minor`, or `major`
   - Submit to stores: `true` or `false`
5. Click **Run workflow**

## Commit Message Format

Follow conventional commits for automatic version bumping:

```bash
# Patch version (1.0.0 → 1.0.1)
git commit -m "fix: resolve login issue"
git commit -m "chore: update dependencies"

# Minor version (1.0.0 → 1.1.0)
git commit -m "feat: add dark mode support"

# Major version (1.0.0 → 2.0.0)
git commit -m "feat!: redesign entire UI"
# or
git commit -m "feat: change API structure

BREAKING CHANGE: API endpoints have changed"
```

## Monitoring Builds

After the workflow runs:

1. Check GitHub Actions for workflow status
2. Monitor EAS builds at: https://expo.dev/accounts/[your-account]/projects/killerparty/builds
3. Review the GitHub release created at: https://github.com/[your-repo]/releases

## Build Status

EAS builds run asynchronously and may take 10-30 minutes. The workflow triggers the builds but doesn't wait for completion to avoid long-running workflows.

Check build status:
```bash
cd mobile
eas build:list
```

## Troubleshooting

### Workflow doesn't trigger

- Ensure commits are pushed to `main` branch
- Check that changes are in `mobile/` directory
- Verify GitHub Actions are enabled in repository settings

### Build fails

- Check Expo token is valid: `npx expo whoami`
- Review EAS build logs: `eas build:list`
- Ensure all dependencies are properly installed

### Version not bumping

- Verify commit messages follow conventional commit format
- Check workflow logs for version bump detection
- Manually trigger workflow with specific version bump type

### Store submission fails

- Verify all required secrets are configured
- Check EAS submit configuration
- Review Apple/Google Console settings and permissions

## Current Version Sync

Note: Your project currently has a version mismatch:
- `mobile/package.json`: 1.0.0
- `mobile/app.json`: 1.1.4

The workflow will sync these files on the next release. Consider manually aligning them before running the workflow.

## Resources

- [Expo Application Services (EAS)](https://docs.expo.dev/eas/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [EAS Submit](https://docs.expo.dev/submit/introduction/)
