# EchoesStudio

Public web interface for EchoesEngine video generation, built with Next.js and Tailwind CSS.

## Environment

Create a local env file from `.env.example` and set:

- `ENGINE_API_URL`
- `NEXT_PUBLIC_SITE_URL`

Example:

```bash
ENGINE_API_URL=http://127.0.0.1:8080
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## Local Development

```bash
npm install
npm run build
npm run start
```

The public landing page is served at `/`, and the generator is available at `/create`.

## EchoesEngine API Connection

EchoesStudio proxies requests to the EchoesEngine API through these server routes:

- `POST /generate`
- `GET /status/:jobId`
- `GET /video/:jobId`
- `POST /api/payment`

Set `ENGINE_API_URL` to the EchoesEngine server address before starting production.

## Vercel Deployment

1. Push the project to a Git repository.
2. Import the repo into Vercel.
3. Set environment variables in the Vercel dashboard:
   - `ENGINE_API_URL`
   - `NEXT_PUBLIC_SITE_URL`
4. Use the repository root `EchoesStudio`.
5. Confirm the build command is `npm run build`.
6. Confirm the production start command is `npm run start`.
7. Deploy.

Recommended production values:

```bash
ENGINE_API_URL=https://your-echoesengine-api.example
NEXT_PUBLIC_SITE_URL=https://your-echoesstudio-domain.example
```

The app uses the standard production commands:

```bash
npm run build
npm run start
```

For public deployment, make sure the EchoesEngine API server is reachable from the deployed app over HTTPS and that `/generate`, `/status/{jobId}`, and `/video/{jobId}` are accessible from Vercel.

## Public Routes

- `/` landing page
- `/create` public generator
- `POST /generate` EchoesEngine proxy
- `GET /status/:jobId` EchoesEngine proxy
- `GET /video/:jobId` EchoesEngine proxy
- `POST /api/payment` Stripe placeholder, currently disabled
