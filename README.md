# Namaste Node.js — Course Practice

Node.js learning notes and a small Express/MongoDB server exercise.

## Source map

- [Season-1 concept](<Season-1 concept>): course learning material.
- [app.js](app.js): Express entry and server startup after database connection.
- [config/database.js](config/database.js): environment-configured MongoDB helper.
- [user.js](user.js): user-related learning code.

## Local setup

Use Node.js 24 and your own development MongoDB database.

~~~sh
git clone https://github.com/Anant23452/Namaste-Node.git
cd Namaste-Node
npm ci
cp .env.example .env
~~~

Set `MONGODB_URI` in the ignored .env file. `MONGODB_DB` is optional and defaults to `test`.

~~~sh
node --env-file=.env app.js
~~~

The explicit Node flag loads the environment file; the app does not automatically load dotenv. The checked server listens on http://localhost:3000.

## Scope and next work

This is a course-practice server, not a complete authentication or production API. Use a disposable development database for CRUD experiments. Never commit connection strings or access keys.

Next: define one resource, validate input, add consistent errors, and write request-level tests. The root package currently has no start/test script.

Namaste Node.js and its original curriculum are attributable to their creators; this repository records the learning exercises.
