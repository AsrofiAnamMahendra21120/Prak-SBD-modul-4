# Smart Library API - Deployment Guide

## Prerequisites
1. Git installed
2. Node.js dan npm installed
3. GitHub account
4. Vercel account (https://vercel.com)
5. PostgreSQL database (Cloud hosted like Heroku PostgreSQL, Supabase, etc.)

---

## Step 1: Setup Environment Variables

1. Create `.env` file di root project:
```
DATABASE_URL=postgresql://user:password@host:port/database_name
PORT=3000
```

2. Jangan commit `.env` file ke git. Pastikan sudah ada `.gitignore`:
```
.env
node_modules
.vercel
```

---

## Step 2: Push Code to GitHub

```bash
cd smart-library-api-main
git add .
git commit -m "feat: implement full CRUD, global search, return logic, and statistics endpoint"
git push origin main
```

---

## Step 3: Deploy to Vercel

### Option A: Via Vercel Website (Recommended)

1. Go to https://vercel.com
2. Login with GitHub account
3. Click "Add New..." → "Project"
4. Select repository "smart-library-api-main"
5. Configure:
   - **Framework Preset**: Other
   - **Build Command**: Leave empty (sudah ada vercel.json)
   - **Output Directory**: Leave empty
   - **Install Command**: `npm install`
   - **Start Command**: `npm start`

6. Add Environment Variables:
   - Klik "Environment Variables"
   - Add: `DATABASE_URL` dengan nilai PostgreSQL connection string Anda

7. Click "Deploy"

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

---

## Step 4: Get Vercel URL

Setelah deployment berhasil, Vercel akan memberikan URL seperti:
```
https://smart-library-api.vercel.app
```

Gunakan URL ini sebagai base URL untuk testing di Postman.

---

## Troubleshooting

### Issue: "DATABASE_URL not found"
**Solution**: Pastikan environment variable sudah di-set di Vercel dashboard:
1. Go to Project Settings
2. Go to Environment Variables
3. Add DATABASE_URL

### Issue: Database Connection Error
**Solution**: 
- Verifikasi connection string Anda
- Pastikan database firewall memperbolehkan koneksi dari Vercel IPs
- Untuk Supabase/Heroku, pastikan sudah di-whitelist

### Issue: 504 Timeout
**Solution**: 
- Vercel serverless function punya timeout limit
- Untuk long queries, optimize SQL atau gunakan pagination

---

## Testing After Deployment

1. Open Postman
2. Set Base URL: `https://your-vercel-domain.vercel.app`
3. Test endpoint:
   ```
   GET https://your-vercel-domain.vercel.app/api/authors
   ```

---

## Database Setup

Pastikan database Anda sudah memiliki tables:

```sql
-- Authors Table
CREATE TABLE authors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  nationality VARCHAR(100)
);

-- Categories Table
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- Books Table
CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  isbn VARCHAR(20) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  author_id INT REFERENCES authors(id),
  category_id INT REFERENCES categories(id),
  total_copies INT NOT NULL,
  available_copies INT NOT NULL
);

-- Members Table
CREATE TABLE members (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  member_type VARCHAR(50),
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Loans Table
CREATE TABLE loans (
  id SERIAL PRIMARY KEY,
  book_id INT NOT NULL REFERENCES books(id),
  member_id INT NOT NULL REFERENCES members(id),
  borrow_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  due_date TIMESTAMP NOT NULL,
  return_date TIMESTAMP,
  status VARCHAR(50) DEFAULT 'BORROWED'
);
```

---

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| DATABASE_URL | PostgreSQL connection string | postgresql://user:pass@host:5432/db |
| PORT | Server port | 3000 |

---

## API Documentation

See `API_DOCUMENTATION.md` untuk dokumentasi lengkap semua endpoint.
