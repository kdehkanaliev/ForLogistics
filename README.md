

## Stack

- Node.js
- Express.js
- PostgreSQL with `pg`
- JWT authentication
- bcrypt password hashing
- multer file uploads
- uuid identifiers

## Setup

1. Copy `.env.example` to `.env`
2. Update PostgreSQL credentials and secrets
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm run dev
```

The application auto-creates required tables and seeds the initial SuperAdmin using `SUPERADMIN_USERNAME` and `SUPERADMIN_PASSWORD`.

## API Summary

### Auth

- `POST /api/auth/superadmin/login`
- `POST /api/auth/company/login`

### Companies

- `POST /api/companies`
- `GET /api/companies`
- `GET /api/companies/:id`
- `PUT /api/companies/:id`
- `DELETE /api/companies/:id`

### Vehicles

- `POST /api/vehicles`
- `GET /api/vehicles?search=&status=&company_id=`
- `GET /api/vehicles/:id`
- `PUT /api/vehicles/:id`
- `DELETE /api/vehicles/:id`

### Documents

- `POST /api/documents`
- `GET /api/documents/vehicle/:vehicleId`
- `GET /api/documents/:id`
- `DELETE /api/documents/:id`

### Notifications

- `GET /api/notifications`
