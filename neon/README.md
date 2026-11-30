# Neon PostgreSQL Setup Guide — Manai Foundation CMS

This project uses **Neon Serverless PostgreSQL** (`https://neon.tech`) for data storage, dynamic project CMS management, message triage, and donation ledger tracking.

---

## 1. Create your Neon Database
1. Go to [neon.tech](https://neon.tech) and create a free project (e.g. `manai-foundation-db`).
2. In your Neon dashboard, copy the standard Postgres **Connection String**:
   ```
   postgres://username:password@ep-xyz.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```

---

## 2. Initialize the Database Schema
1. In your Neon Dashboard, open the **SQL Editor** tab.
2. Open the file `neon/schema.sql` in this repo.
3. Paste its contents into the Neon SQL Editor and click **Run**.
   *This creates all tables: `admin_users`, `projects`, `contact_enquiries`, `volunteer_applications`, `newsletter_subscribers`, and `donation_pledges`.*

---

## 3. Configure Environment Variables
In your project `.env` file, add your Neon connection string:
```env
DATABASE_URL=postgres://username:password@ep-xyz.us-east-2.aws.neon.tech/neondb?sslmode=require
JWT_SECRET=manai-foundation-secure-jwt-secret-key-2026
```

---

## 4. Seed the Database
Run the seed script to create your superadmin account and pre-populate verified projects:
```bash
npm run db:seed
```
Default initial login credentials:
- **Email:** `admin@manaifoundation.org`
- **Password:** `admin123456`

---

## 5. Start the Application & Access the CMS
Start the dev server:
```bash
npm run dev
```
- **Public Website:** `http://localhost:5173/`
- **Admin CMS Portal:** `http://localhost:5173/admin`
- **Admin Login:** `http://localhost:5173/admin/login`
