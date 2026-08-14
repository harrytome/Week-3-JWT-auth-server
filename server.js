// server.js - OAuth 2.0 Express Server const express = require('express');
const express = require('express');
const OAuthServer = require('@node-oauth/express-oauth-server');
const bodyParser = require('body-parser');

const app = express();

const oauth = new OAuthServer({
  model: require('./model'),
  grants: ['authorization_code'],
  accessTokenLifetime: 3600,
  refreshTokenLifetime: 14 * 24 * 60 * 60,
  allowEmptyState: false,
  allowExtendedTokenAttributes: false,
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// 1. Authorization Endpoint – asks the user to log in and returns a code
app.all('/oauth/authorize', oauth.authorize({
  authenticateHandler: {
    handle: (req) => ({
      id: req.body?.userId || 1,
      name: req.body?.userId ? `User ${req.body.userId}` : 'admin',
    }),
  },
}));

// 2. Token Exchange Endpoint – turns the code into an access token
app.all('/oauth/token', oauth.token());

// 3. Protected Resource Endpoint – only works with a valid access token
app.get('/api/profile', oauth.authenticate(), (req, res) => {
  return res.json({
    user: res.locals.oauth.token.user,
    issued_to: res.locals.oauth.token.client.id
  });
});

app.listen(3001, () => console.log('Auth server running on http://localhost:3001'));