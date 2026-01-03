# CI/CD Setup TODO

## Information Gathered

- Project is a Vite React TypeScript app with Firebase Firestore integration
- Uses Firebase for database (Firestore) and Vercel for deployment with custom domain
- Already has Git repository set up
- No existing CI/CD workflows

## Plan

- [x] Create GitHub Actions workflow for CI/CD (.github/workflows/ci-cd.yml)
  - [x] Test job: Lint and build on pushes and PRs
  - [x] Deploy Firebase job: Deploy Firestore rules when changed on main branch
  - [x] Deploy Vercel job: Deploy to Vercel on pushes to main branch
- [ ] Set up GitHub repository secrets for Firebase and Vercel
- [ ] Connect Vercel project to GitHub repository (if not already done)
- [ ] Test the CI/CD pipeline with a sample commit

## Dependent Files to be edited

- .github/workflows/ci-cd.yml (created)

## Followup steps

- Add the following secrets to your GitHub repository:
  - FIREBASE_TOKEN: Firebase CI token for deployment
  - VERCEL_TOKEN: Vercel token for deployment
  - VERCEL_ORG_ID: Vercel organization ID
  - VERCEL_PROJECT_ID: Vercel project ID
- Ensure your Vercel project is connected to the GitHub repository for automatic deployments
- Push the workflow file to trigger the first CI run
