# AgeLink AI — Web Client

React + TypeScript frontend for the AgeLink AI matchmaking platform.

## Backend
- **Local API Gateway**: services run directly on localhost (see ports below)
- **AWS API Gateway**: `https://14s8rqygwl.execute-api.il-central-1.amazonaws.com`
- Switch via `VITE_API_BASE_URL` in `.env.local` (local) or `.env.production`

## Service ports (local dev)
| Service  | Port  |
|----------|-------|
| Profile  | 51730 |
| Matching | 51728 |
| Activity | 51732 |
| Query    | 51726 |

## API conventions
- All request/response bodies use **camelCase**
- All services return standard HTTP status codes (200, 201, 204, 400, 404)
- Backend repo: `yoles1/project1`

## Stack
- React 18 + TypeScript
- Vite
- React Router v6
- TanStack Query (server state)
- Axios (HTTP client)
- API types live in `src/api/types.ts`
- API client functions live in `src/api/client.ts`

## Key domain concepts
- **Profile**: a user with age, region, interests, activityLevel
- **Match**: result of running the matching pipeline for a seeker — contains scored candidates with Claude-generated headlines, shared themes and activity suggestions
- **Activity**: AI-generated activity suggestion for a profile or pair
- **Query**: natural language search (e.g. "find women 50-65 near Tel Aviv who like hiking")

## Environment variables
- `VITE_API_BASE_URL` — base URL for all API calls (no trailing slash)

## Deployment
- Hosted on S3 + CloudFront (AWS)
- Deployed via GitHub Actions on push to `release` branch
- Terraform in `terraform/` manages S3 bucket, CloudFront distribution and ACM cert
