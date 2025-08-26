# CI/CD Pipeline Documentation

This document explains how to use the automated CI/CD pipeline for the Remify VS Code extension.

## Overview

The GitHub Actions workflow in `.github/workflows/package-and-release.yml` provides:

- **Automated Building**: Type checking, linting, and compilation
- **VSIX Packaging**: Creates installable VS Code extension packages
- **Artifact Storage**: Stores VSIX files for manual download
- **Automated Releases**: Creates GitHub releases with VSIX attachments

## Workflow Triggers

### 1. Push to Main Branch
```bash
git push origin main
```
- Builds and packages the extension
- Stores VSIX as a workflow artifact
- No release is created

### 2. Tag Push (Release)
```bash
git tag v1.0.0
git push origin v1.0.0
```
- Builds and packages the extension
- Creates a GitHub release
- Attaches VSIX file to the release
- Generates release notes from commit history

### 3. Manual Dispatch
- Go to Actions tab in GitHub
- Select "Package and Release VS Code Extension"
- Click "Run workflow"
- Optionally enable "Create a release" checkbox

## Build Process

The workflow performs these steps:

1. **Setup**: Node.js 20.x with npm dependency caching
2. **Install**: `npm ci` to install dependencies
3. **Type Check**: `npm run check-types` using TypeScript
4. **Lint**: `npm run lint` using ESLint
5. **Compile**: `npm run package` using esbuild
6. **Package**: `npx @vscode/vsce package` to create VSIX
7. **Validate**: Verify VSIX package integrity
8. **Store/Release**: Upload as artifact or create release

## Release Versioning

The pipeline supports semantic versioning:

- `v1.0.0` - Regular release
- `v1.0.0-alpha.1` - Pre-release (alpha)
- `v1.0.0-beta.1` - Pre-release (beta)
- `v1.0.0-rc.1` - Pre-release (release candidate)

Pre-release versions are automatically marked as "pre-release" on GitHub.

## Artifacts

### Build Artifacts (7 days retention)
- `build-artifacts`: Contains `dist/` and `out/` directories
- Useful for debugging build issues

### VSIX Artifacts (30 days retention)
- `remify-vsix`: Contains the packaged extension file
- Can be downloaded and installed manually

## Local Development

To build locally:

```bash
# Install dependencies
npm install

# Build for development
npm run package

# Create VSIX package
npx @vscode/vsce package
```

## Installation from VSIX

1. Download VSIX file from:
   - GitHub release assets
   - Workflow artifacts (requires GitHub login)

2. Install in VS Code:
   - Open Extensions view (Ctrl+Shift+X)
   - Click "..." menu → "Install from VSIX..."
   - Select the downloaded .vsix file

## Release Workflow

### For New Releases

1. **Update Version** (optional):
   ```bash
   npm version patch  # or minor, major
   ```

2. **Create and Push Tag**:
   ```bash
   git tag v$(node -p "require('./package.json').version")
   git push origin --tags
   ```

3. **Automatic Process**:
   - Workflow builds and packages extension
   - Creates GitHub release with auto-generated notes
   - Attaches VSIX file to release

### For Pre-releases

Use pre-release version tags:
```bash
npm version prerelease --preid=alpha
git tag v$(node -p "require('./package.json').version")
git push origin --tags
```

## Troubleshooting

### Build Failures

1. Check the Actions tab for detailed logs
2. Common issues:
   - TypeScript compilation errors
   - ESLint violations
   - Missing dependencies

### VSIX Issues

1. Verify package.json fields:
   - `name`, `version`, `publisher`
   - `repository`, `license`
   - `engines.vscode`

2. Check .vscodeignore for excluded files

### Release Problems

1. Ensure tag follows semantic versioning
2. Check that GITHUB_TOKEN has sufficient permissions
3. Verify repository settings allow Actions to create releases

## Configuration

### Environment Variables

The workflow uses these environment variables:
- `EXTENSION_NAME`: Set to "remify"
- `GITHUB_TOKEN`: Automatically provided by GitHub

### Customization

To modify the workflow:

1. Edit `.github/workflows/package-and-release.yml`
2. Key areas to customize:
   - Node.js version
   - Build steps
   - Artifact retention
   - Release notes format

### Dependencies

Required for the pipeline:
- `@vscode/vsce`: VSIX packaging tool
- Node.js 20.x
- npm with package-lock.json

## Security

- No secrets are stored in the repository
- GITHUB_TOKEN is automatically provided
- Dependencies are installed from package-lock.json
- Build artifacts are scanned and validated

## Support

For issues with the CI/CD pipeline:

1. Check the Actions tab for detailed logs
2. Review this documentation
3. Create an issue in the repository
4. Include workflow run logs and error messages