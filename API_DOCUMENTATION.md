# Smart Library API - Complete Endpoint Documentation

## Base URL
- **Development**: `http://localhost:3000`
- **Production (Vercel)**: `https://your-vercel-domain.vercel.app` (setelah deploy)

---

## 1. AUTHORS ENDPOINTS

### GET /api/authors
Mengambil semua authors dengan optional search

**Query Parameters:**
- `name` (optional): String untuk pencarian nama author

**Example Requests:**
```
GET /api/authors
GET /api/authors?name=Stephen King
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Stephen King",
    "nationality": "American"
  }
]
```

---

### GET /api/authors/:id
Mengambil author berdasarkan ID

**Path Parameters:**
- `id`: ID author

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Stephen King",
  "nationality": "American"
}
```

---

### POST /api/authors
Menambahkan author baru

**Request Body:**
```json
{
  "name": "Stephen King",
  "nationality": "American"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "name": "Stephen King",
  "nationality": "American"
}
```

---

### PUT /api/authors/:id
Mengupdate author

**Path Parameters:**
- `id`: ID author

**Request Body:**
```json
{
  "name": "Stephen Edwin King",
  "nationality": "United States"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Stephen Edwin King",
  "nationality": "United States"
}
```

---

### DELETE /api/authors/:id
Menghapus author

**Path Parameters:**
- `id`: ID author

**Response (200 OK):**
```json
{
  "message": "Author berhasil dihapus",
  "data": {
    "id": 1,
    "name": "Stephen King",
    "nationality": "American"
  }
}
```

---

## 2. CATEGORIES ENDPOINTS

### GET /api/categories
Mengambil semua categories dengan optional search

**Query Parameters:**
- `name` (optional): String untuk pencarian nama kategori

**Example Requests:**
```
GET /api/categories
GET /api/categories?name=Horror
```

---

### GET /api/categories/:id
Mengambil kategori berdasarkan ID

---

### POST /api/categories
Menambahkan kategori baru

**Request Body:**
```json
{
  "name": "Horror"
}
```

---

### PUT /api/categories/:id
Mengupdate kategori

**Request Body:**
```json
{
  "name": "Thriller"
}
```

---

### DELETE /api/categories/:id
Menghapus kategori

---

## 3. BOOKS ENDPOINTS

### GET /api/books
Mengambil semua buku dengan optional search

**Query Parameters:**
- `title` (optional): String untuk pencarian judul buku

**Example Requests:**
```
GET /api/books
GET /api/books?title=Harry
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "isbn": "978-0-7475-3269-9",
    "title": "Harry Potter and the Philosopher's Stone",
    "author_id": 2,
    "category_id": 1,
    "total_copies": 10,
    "available_copies": 8,
    "author_name": "J.K. Rowling",
    "category_name": "Fantasy"
  }
]
```

---

### GET /api/books/:id
Mengambil buku berdasarkan ID

---

### POST /api/books
Menambahkan buku baru

**Request Body:**
```json
{
  "isbn": "978-0-7475-3269-9",
  "title": "Harry Potter and the Philosopher's Stone",
  "author_id": 2,
  "category_id": 1,
  "total_copies": 10
}
```

---

### PUT /api/books/:id
Mengupdate buku

**Request Body:**
```json
{
  "isbn": "978-0-7475-3269-9",
  "title": "Harry Potter and the Philosopher's Stone",
  "author_id": 2,
  "category_id": 1,
  "total_copies": 15
}
```

---

### DELETE /api/books/:id
Menghapus buku

---

## 4. MEMBERS ENDPOINTS

### GET /api/members
Mengambil semua members

---

### GET /api/members/:id
Mengambil member berdasarkan ID

---

### POST /api/members
Mendaftarkan member baru

**Request Body:**
```json
{
  "full_name": "Asrofi Anam Mahendra",
  "email": "asrofi@example.com",
  "member_type": "student"
}
```

**Response (201 Created):**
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

---

### PUT /api/members/:id
Mengupdate member

**Request Body:**
```json
{
  "full_name": "Asrofi Anam Mahendra",
  "email": "asrofi.mahendra@example.com",
  "member_type": "regular"
}
```

---

### DELETE /api/members/:id
Menghapus member

---

## 5. LOANS ENDPOINTS

### GET /api/loans
Mengambil semua peminjaman

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "book_id": 1,
    "member_id": 1,
    "borrow_date": "2024-04-20T10:00:00.000Z",
    "due_date": "2024-05-04T10:00:00.000Z",
    "return_date": null,
    "status": "BORROWED",
    "book_title": "Harry Potter and the Philosopher's Stone",
    "member_name": "Asrofi Anam Mahendra"
  }
]
```

---

### GET /api/loans/:id
Mengambil peminjaman berdasarkan ID

---

### POST /api/loans
Membuat peminjaman baru

**Request Body:**
```json
{
  "book_id": 1,
  "member_id": 1,
  "due_date": "2024-05-04"
}
```

**Response (201 Created):**
```json
{
  "message": "Peminjaman berhasil dicatat!",
  "data": {
    "id": 1,
    "book_id": 1,
    "member_id": 1,
    "borrow_date": "2024-04-25T10:00:00.000Z",
    "due_date": "2024-05-04T10:00:00.000Z",
    "return_date": null,
    "status": "BORROWED"
  }
}
```

---

### POST /api/loans/:loan_id/return
Mengembalikan buku (status BORROWED → RETURNED, update available_copies)

**Path Parameters:**
- `loan_id`: ID peminjaman

**Response (200 OK):**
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

---

### DELETE /api/loans/:id
Menghapus peminjaman

---

## 6. REPORTS ENDPOINTS

### GET /api/reports/stats
Mengambil statistik perpustakaan

**Response (200 OK):**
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

---

## FEATURES SUMMARY

✅ **Full CRUD Operations**
- Authors, Categories, Books, Members, Loans - semua memiliki GET, POST, PUT, DELETE

✅ **Global Search**
- GET /api/authors?name=...
- GET /api/categories?name=...
- GET /api/books?title=...

✅ **Return Book Logic**
- POST /api/loans/:loan_id/return
- Otomatis mengupdate status ke RETURNED
- Otomatis set return_date
- Otomatis menambah available_copies

✅ **Statistics Report**
- GET /api/reports/stats
- Total buku, authors, categories, dan peminjaman aktif

---

## ERROR RESPONSES

### 404 Not Found
```json
{
  "error": "Author tidak ditemukan"
}
```

### 400 Bad Request
```json
{
  "error": "Buku sedang tidak tersedia (stok habis)."
}
```

### 500 Internal Server Error
```json
{
  "error": "Database connection error"
}
```
