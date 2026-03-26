# User Management REST API

Simple REST API for users using Node.js + Express + JSON file storage.

## Features

- GET /users
  - Optional query params: `search` (by name), `sort` (`name` or `email`), `order` (`asc`, `desc`)
- GET /users/:id
- POST /users
- PUT /users/:id
- DELETE /users/:id
- Data persisted to `data/users.json`

## Project Structure

- `src/index.js` app setup + routes
- `src/routes/userRoutes.js` routes
- `src/controllers/userController.js` business API logic + validation
- `src/services/userService.js` data operations (filter, sort, CRUD)
- `src/utils/fileHandler.js` read/write JSON file
- `data/users.json` initial data

## Dependencies

- express
- uuid

## Install

```bash
npm install
```

## Start

```bash
npm run start
```

For development with auto restart:

```bash
npm run dev
```

## API Contract

### 1. GET /users

- Response: 200 array of user objects
- Query options
  - `search`: partial match on name
  - `sort`: `name` or `email`
  - `order`: `asc` (default) / `desc`

### 2. GET /users/:id

- 200 found object
- 404 not found

### 3. POST /users

- Body: `{ name, email, ... }`
- Required: `name`, `email`
- 400 if missing/invalid email
- 201 created

### 4. PUT /users/:id

- Body: fields to update
- 400 if `email` invalid
- 404 if user not found

### 5. DELETE /users/:id

- 200 success message
- 404 user not found

## Validation

- Name and email are required on create.
- Email format validated on create/update.

## Notes

- JSON file storage is atomic for simple use cases.
- If `data/users.json` is empty/missing, it starts with `[]`.

## Test Data

Initial users are in `data/users.json` with UUID ids.
