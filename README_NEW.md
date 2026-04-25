# Smart Library API

Aplikasi RESTful API untuk Sistem Manajemen Perpustakaan Pintar (Smart Library). API ini melayani pendataan buku, penulis, kategori, anggota perpustakaan, hingga transaksi peminjaman buku dengan fitur pencarian global dan laporan statistik.

## Teknologi yang Digunakan
- **Node.js** & **Express.js** (Web Framework)
- **PostgreSQL** (Database Relasional)
- **node-postgres (pg)** (PostgreSQL client untuk Node.js)
- **Vercel** (Deployment Platform)

---

## ✨ Fitur Utama

### 1. ✅ Full CRUD Operations
Semua entitas (Authors, Categories, Books, Members, Loans) memiliki operasi CRUD lengkap:
- **GET** - Ambil semua data
- **GET /:id** - Ambil data berdasarkan ID
- **POST** - Tambah data baru
- **PUT /:id** - Update data
- **DELETE /:id** - Hapus data

### 2. 🔍 Global Search
Fitur pencarian dinamis pada:
- **Authors**: Cari berdasarkan `name` → `GET /api/authors?name=Stephen`
- **Categories**: Cari berdasarkan `name` → `GET /api/categories?name=Horror`
- **Books**: Cari berdasarkan `title` → `GET /api/books?title=Harry`

### 3. 📚 Return Book Logic (Pengembalian Buku)
Endpoint khusus untuk menangani pengembalian buku:
- **POST /api/loans/:loan_id/return**
- Otomatis mengubah status peminjaman dari **BORROWED** → **RETURNED**
- Otomatis mengisi `return_date` dengan timestamp saat ini
- Otomatis menambah kembali `available_copies` pada tabel books
- Semua perubahan dalam satu transaksi database (ACID compliant)

### 4. 📊 Statistics Report
Endpoint laporan statistik perpustakaan:
- **GET /api/reports/stats**
- Menampilkan:
  - Total jumlah buku yang terdaftar
  - Total jumlah penulis (authors)
  - Total jumlah kategori
  - Total transaksi peminjaman yang masih berstatus BORROWED

---

## Base URL

### Development
```
http://localhost:3000
```

### Production (Vercel)
```
https://your-vercel-domain.vercel.app
```

---

## Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/AsrofiAnamMahendra21120/Prak-SBD-modul-4.git
cd smart-library-api-main
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Buat file `.env`:
```
DATABASE_URL=postgresql://user:password@host:port/database_name
PORT=3000
```

### 4. Run Server
```bash
# Development (dengan auto-reload)
npm run dev

# Production
npm start
```

---

## API Endpoints Documentation

### Root Endpoint
```
GET /
Response: Smart Library API is Running...
```

### Authors Endpoints
```
GET    /api/authors              - Get all authors (dengan optional search)
GET    /api/authors/:id          - Get author by ID
POST   /api/authors              - Create new author
PUT    /api/authors/:id          - Update author
DELETE /api/authors/:id          - Delete author
```

### Categories Endpoints
```
GET    /api/categories           - Get all categories (dengan optional search)
GET    /api/categories/:id       - Get category by ID
POST   /api/categories           - Create new category
PUT    /api/categories/:id       - Update category
DELETE /api/categories/:id       - Delete category
```

### Books Endpoints
```
GET    /api/books                - Get all books (dengan optional search by title)
GET    /api/books/:id            - Get book by ID
POST   /api/books                - Create new book
PUT    /api/books/:id            - Update book
DELETE /api/books/:id            - Delete book
```

### Members Endpoints
```
GET    /api/members              - Get all members
GET    /api/members/:id          - Get member by ID
POST   /api/members              - Register new member
PUT    /api/members/:id          - Update member
DELETE /api/members/:id          - Delete member
```

### Loans Endpoints
```
GET    /api/loans                - Get all loans
GET    /api/loans/:id            - Get loan by ID
POST   /api/loans                - Create new loan (borrow book)
POST   /api/loans/:loan_id/return - Return book ⭐ (Special endpoint)
DELETE /api/loans/:id            - Delete loan
```

### Reports Endpoints
```
GET    /api/reports/stats        - Get library statistics ⭐ (New endpoint)
```

---

## Request Examples

### Get All Authors with Search
```bash
curl -X GET "http://localhost:3000/api/authors?name=Stephen"
```

### Get Books with Search
```bash
curl -X GET "http://localhost:3000/api/books?title=Harry"
```

### Borrow a Book
```bash
curl -X POST "http://localhost:3000/api/loans" \
  -H "Content-Type: application/json" \
  -d '{
    "book_id": 1,
    "member_id": 1,
    "due_date": "2024-05-04"
  }'
```

### Return a Book
```bash
curl -X POST "http://localhost:3000/api/loans/1/return"
```

### Get Library Statistics
```bash
curl -X GET "http://localhost:3000/api/reports/stats"
```

---

## Response Examples

### Success Response (200 OK)
```json
[
  {
    "id": 1,
    "name": "Stephen King",
    "nationality": "American"
  }
]
```

### Created Response (201 Created)
```json
{
  "message": "Anggota berhasil didaftarkan!",
  "data": {
    "id": 1,
    "full_name": "Asrofi Anam Mahendra",
    "email": "asrofi@example.com",
    "member_type": "student",
    "joined_at": "2024-04-25T10:00:00.000Z"
  }
}
```

### Return Book Response (200 OK)
```json
{
  "message": "Buku berhasil dikembalikan!",
  "data": {
    "id": 1,
    "book_id": 1,
    "member_id": 1,
    "borrow_date": "2024-04-20T10:00:00.000Z",
    "due_date": "2024-05-04T10:00:00.000Z",
    "return_date": "2024-04-25T10:00:00.000Z",
    "status": "RETURNED"
  }
}
```

### Statistics Response (200 OK)
```json
{
  "message": "Statistik perpustakaan berhasil diambil",
  "data": {
    "totalBooks": 50,
    "totalAuthors": 20,
    "totalCategories": 5,
    "totalBorrowed": 8
  }
}
```

### Error Response (404 Not Found)
```json
{
  "error": "Author tidak ditemukan"
}
```

---

## Database Schema

### Authors Table
```sql
CREATE TABLE authors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  nationality VARCHAR(100)
);
```

### Categories Table
```sql
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);
```

### Books Table
```sql
CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  isbn VARCHAR(20) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  author_id INT REFERENCES authors(id),
  category_id INT REFERENCES categories(id),
  total_copies INT NOT NULL,
  available_copies INT NOT NULL
);
```

### Members Table
```sql
CREATE TABLE members (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  member_type VARCHAR(50),
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Loans Table
```sql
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

## Documentation Files

- **API_DOCUMENTATION.md** - Dokumentasi lengkap semua endpoint
- **DEPLOYMENT_GUIDE.md** - Panduan deployment ke Vercel
- **POSTMAN_TESTING_GUIDE.md** - Panduan testing dengan Postman

---

## Project Structure

```
smart-library-api-main/
├── src/
│   ├── index.js                    # Main server file
│   ├── config/
│   │   └── db.js                  # Database configuration
│   ├── models/
│   │   ├── authorModel.js         # Author data operations
│   │   ├── categoryModel.js       # Category data operations
│   │   ├── bookModel.js           # Book data operations
│   │   ├── memberModel.js         # Member data operations
│   │   ├── loanModel.js           # Loan data operations
│   │   └── reportModel.js         # Report/Statistics data operations
│   ├── controllers/
│   │   ├── authorController.js    # Author endpoints logic
│   │   ├── categoryController.js  # Category endpoints logic
│   │   ├── bookController.js      # Book endpoints logic
│   │   ├── memberController.js    # Member endpoints logic
│   │   ├── loanController.js      # Loan endpoints logic
│   │   └── reportController.js    # Report endpoints logic
│   └── routes/
│       ├── authorRoutes.js        # Author routes
│       ├── categoryRoutes.js      # Category routes
│       ├── bookRoutes.js          # Book routes
│       ├── memberRoutes.js        # Member routes
│       ├── loanRoutes.js          # Loan routes
│       └── reportRoutes.js        # Report routes
├── .env                           # Environment variables
├── .env.example                   # Environment variables example
├── package.json                   # Project dependencies
├── vercel.json                    # Vercel configuration
├── API_DOCUMENTATION.md           # API documentation
├── DEPLOYMENT_GUIDE.md            # Deployment guide
├── POSTMAN_TESTING_GUIDE.md       # Postman testing guide
└── README.md                      # This file
```

---

## Deployment to Vercel

### Quick Start
1. Push code to GitHub
2. Go to https://vercel.com
3. Import repository
4. Add environment variable: `DATABASE_URL`
5. Deploy

See **DEPLOYMENT_GUIDE.md** for detailed instructions.

---

## Testing with Postman

### Steps
1. Download Postman
2. Create new collection
3. Add environment variables
4. Import endpoints
5. Test each endpoint

See **POSTMAN_TESTING_GUIDE.md** for detailed instructions.

---

## Notes

- **Database Transactions**: Return book operation menggunakan database transaction untuk memastikan atomicity
- **Search**: Case-insensitive menggunakan PostgreSQL ILIKE operator
- **Stock Management**: Available copies otomatis berkurang saat borrow dan bertambah saat return
- **Error Handling**: Semua endpoint memiliki error handling yang proper dengan status code HTTP yang sesuai

---

## Author

Asrofi Anam Mahendra

## License

ISC
