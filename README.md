## OAuth 2.0 Authorization Server Build Guide (Node.js & Express)
Purpose:
This is a hands-on, step-by-step guide for building a basic OAuth 2.0 Authorization Server using Node.js and Express. It is designed for educational purposes, enabling users to issue tokens and protect a private API endpoint, following the same process as demonstrated in class.
## What You Build:
A Node.js server (using Express) that acts as an OAuth 2.0 Authorization Server.The server can issue authorization codes, exchange them for access tokens, and protect a private API endpoint.The OAuth flow is demonstrated manually using a browser and curl commands.
## Folder Structure:
week3/auth-server/ containing package.json, model.js, and server.js.
Key Steps:
Setup & Installation:Create the project folder and initialize package.json with CommonJS settings.Install dependencies: @node-oauth/express-oauth-server, body-parser, and express using pnpm.Create Server Files:model.js: Implements an in-memory data model for OAuth clients, codes, and tokens. It defines allowed clients and provides functions for handling OAuth data.server.js: Sets up the Express server with OAuth endpoints:/oauth/authorize: Authorization endpoint for user login and code issuance./oauth/token: Token exchange endpoint./api/profile: Protected resource endpoint, accessible only with a valid access token.Launch the Server:Start the server with node server.js.Manual OAuth Flow:Request an authorization code via browser.Exchange the code for an access token using curl.Access the protected /api/profile endpoint with the access token.Test error handling with invalid tokens.
## Final Checklist:
Server starts without errors.
Authorization code and access token can be obtained.
Protected endpoint is accessible with a valid token and returns 401 for invalid tokens.Screenshots are taken for verification.
## Troubleshooting:
Common issues (missing modules, port conflicts, token errors) and their solutions are provided.

