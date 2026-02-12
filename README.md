# Ho'okele Systems - hookelesystems.com

Single-page React website for Ho'okele Systems IT consulting.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Deployed to AWS S3 + CloudFront

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output goes to `dist/`.

## Deployment to AWS S3 + CloudFront

### Prerequisites

- AWS CLI configured with appropriate credentials
- An S3 bucket configured for static website hosting
- A CloudFront distribution pointing to the S3 bucket
- Route 53 (or your DNS provider) configured for hookelesystems.com

### 1. Create S3 Bucket

```bash
aws s3 mb s3://hookelesystems.com

aws s3 website s3://hookelesystems.com \
  --index-document index.html \
  --error-document index.html
```

### 2. Set Bucket Policy for Public Read

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::hookelesystems.com/*"
    }
  ]
}
```

### 3. Build & Deploy

```bash
npm run build

aws s3 sync dist/ s3://hookelesystems.com \
  --delete \
  --cache-control "public, max-age=31536000, immutable" \
  --exclude "index.html"

aws s3 cp dist/index.html s3://hookelesystems.com/index.html \
  --cache-control "public, max-age=0, must-revalidate"
```

### 4. Invalidate CloudFront Cache

```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

### 5. CloudFront Configuration Notes

- Set the default root object to `index.html`
- Create a custom error response for 403/404 that returns `/index.html` with 200 status (for SPA routing)
- Use an ACM certificate for HTTPS on hookelesystems.com
- Enable compression (gzip/brotli)
