# Smart Library API - Postman Testing Guide

## Setup Postman

### 1. Download & Install Postman
- Download dari https://www.postman.com/downloads/
- Atau gunakan web version di https://web.postman.co

### 2. Create Collection
1. Click "File" → "New" → "Collection"
2. Name: "Smart Library API"
3. Save

### 3. Add Environment Variables
1. Click "Environment" icon (kiri)
2. Click "+" untuk create environment baru
3. Name: "Smart Library Dev"
4. Add variables:

```
Variable Name          | Initial Value
base_url              | http://localhost:3000
or
base_url              | https://your-vercel-domain.vercel.app
```

5. Save

---

## Testing All Endpoints

### SETUP: Set Base URL
Sebelum testing, pilih environment dan set {{base_url}} sebagai base URL untuk semua requests.

---

## 1. AUTHORS ENDPOINTS

### 1.1 GET All Authors
```
GET {{base_url}}/api/authors
```

**Expected Response (200):**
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

### 1.2 GET Authors with Search
```
GET {{base_url}}/api/authors?name=Stephen
```

---

### 1.3 GET Author by ID
```
GET {{base_url}}/api/authors/1
```

---

### 1.4 POST Create Author
```
POST {{base_url}}/api/authors
Content-Type: application/json

{
  "name": "J.K. Rowling",
  "nationality": "British"
}
```

**Expected Response (201):**
```json
{
  "id": 2,
  "name": "J.K. Rowling",
  "nationality": "British"
}
```

---

### 1.5 PUT Update Author
```
PUT {{base_url}}/api/authors/1
Content-Type: application/json

{
  "name": "Stephen Edwin King",
  "nationality": "United States"
}
```

---

### 1.6 DELETE Author
```
DELETE {{base_url}}/api/authors/1
```

**Expected Response (200):**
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

### 2.1 GET All Categories
```
GET {{base_url}}/api/categories
```

---

### 2.2 GET Categories with Search
```
GET {{base_url}}/api/categories?name=Fantasy
```

---

### 2.3 POST Create Category
```
POST {{base_url}}/api/categories
Content-Type: application/json

{
  "name": "Horror"
}
```

---

### 2.4 PUT Update Category
```
PUT {{base_url}}/api/categories/1
Content-Type: application/json

{
  "name": "Thriller"
}
```

---

### 2.5 DELETE Category
```
DELETE {{base_url}}/api/categories/1
```

---

## 3. BOOKS ENDPOINTS

### 3.1 GET All Books
```
GET {{base_url}}/api/books
```

---

### 3.2 GET Books with Search (by title)
```
GET {{base_url}}/api/books?title=Harry
```

---

### 3.3 GET Book by ID
```
GET {{base_url}}/api/books/1
```

---

### 3.4 POST Create Book
```
POST {{base_url}}/api/books
Content-Type: application/json

{
  "isbn": "978-0-7475-3269-9",
  "title": "Harry Potter and the Philosopher's Stone",
  "author_id": 2,
  "category_id": 1,
  "total_copies": 10
}
```

**Expected Response (201):**
```json
{
  "id": 1,
  "isbn": "978-0-7475-3269-9",
  "title": "Harry Potter and the Philosopher's Stone",
  "author_id": 2,
  "category_id": 1,
  "total_copies": 10,
  "available_copies": 10
}
```

---

### 3.5 PUT Update Book
```
PUT {{base_url}}/api/books/1
Content-Type: application/json

{
  "isbn": "978-0-7475-3269-9",
  "title": "Harry Potter and the Philosopher's Stone",
  "author_id": 2,
  "category_id": 1,
  "total_copies": 15
}
```

---

### 3.6 DELETE Book
```
DELETE {{base_url}}/api/books/1
```

---

## 4. MEMBERS ENDPOINTS

### 4.1 GET All Members
```
GET {{base_url}}/api/members
```

---

### 4.2 GET Member by ID
```
GET {{base_url}}/api/members/1
```

---

### 4.3 POST Register Member
```
POST {{base_url}}/api/members
Content-Type: application/json

{
  "full_name": "Asrofi Anam Mahendra",
  "email": "asrofi@example.com",
  "member_type": "student"
}
```

**Expected Response (201):**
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

### 4.4 PUT Update Member
```
PUT {{base_url}}/api/members/1
Content-Type: application/json

{
  "full_name": "Asrofi Anam Mahendra",
  "email": "asrofi.mahendra@example.com",
  "member_type": "regular"
}
```

---

### 4.5 DELETE Member
```
DELETE {{base_url}}/api/members/1
```

---

## 5. LOANS ENDPOINTS

### 5.1 GET All Loans
```
GET {{base_url}}/api/loans
```

**Expected Response (200):**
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

### 5.2 GET Loan by ID
```
GET {{base_url}}/api/loans/1
```

---

### 5.3 POST Create Loan (Borrow Book)
```
POST {{base_url}}/api/loans
Content-Type: application/json

{
  "book_id": 1,
  "member_id": 1,
  "due_date": "2024-05-04"
}
```

**Expected Response (201):**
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

### 5.4 POST Return Book (IMPORTANT!)
```
POST {{base_url}}/api/loans/1/return
Content-Type: application/json
```

**Expected Response (200):**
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

✅ Notice: `status` berubah dari "BORROWED" menjadi "RETURNED", dan `return_date` terisi

---

### 5.5 DELETE Loan
```
DELETE {{base_url}}/api/loans/1
```

---

## 6. REPORTS ENDPOINTS

### 6.1 GET Library Statistics
```
GET {{base_url}}/api/reports/stats
```

**Expected Response (200):**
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

## Testing Workflow

### Scenario: Complete Borrow & Return Flow

1. **Create Author**
   - POST /api/authors
   - Get author_id (e.g., 1)

2. **Create Category**
   - POST /api/categories
   - Get category_id (e.g., 1)

3. **Create Book**
   - POST /api/books dengan author_id=1, category_id=1
   - Get book_id (e.g., 1)
   - Note: available_copies = 10

4. **Create Member**
   - POST /api/members
   - Get member_id (e.g., 1)

5. **Create Loan (Borrow)**
   - POST /api/loans dengan book_id=1, member_id=1
   - Get loan_id (e.g., 1)

6. **Check Book Stock**
   - GET /api/books/1
   - Verify: available_copies = 9 (berkurang 1)

7. **Return Book**
   - POST /api/loans/1/return
   - Status berubah ke "RETURNED"
   - return_date terisi otomatis

8. **Check Book Stock Again**
   - GET /api/books/1
   - Verify: available_copies = 10 (kembali)

9. **Check Statistics**
   - GET /api/reports/stats
   - totalBorrowed harus berkurang

---

## Error Testing

### Test 404 Not Found
```
GET {{base_url}}/api/authors/999
```

Expected Response (404):
```json
{
  "error": "Author tidak ditemukan"
}
```

---

### Test Borrow Out of Stock
Jika book.available_copies = 0:
```
POST {{base_url}}/api/loans
{
  "book_id": 1,
  "member_id": 1,
  "due_date": "2024-05-04"
}
```

Expected Response (400):
```json
{
  "error": "Buku sedang tidak tersedia (stok habis)."
}
```

---

### Test Return Non-existent Loan
```
POST {{base_url}}/api/loans/999/return
```

Expected Response (400):
```json
{
  "error": "Peminjaman tidak ditemukan."
}
```

---

## Tips & Tricks

1. **Save responses as examples**: Right-click response → "Save as example"
2. **Use Tests tab**: Klik "Tests" untuk auto-validate response
3. **Export Collection**: Untuk share dengan tim
4. **Monitor Network**: Tab "Network" untuk debug slow requests
5. **Use Pre-request Scripts**: Untuk auto-generate token atau set headers

---

## Postman Collection JSON

Untuk import langsung, bisa copy-paste collection format atau export dari Postman.
