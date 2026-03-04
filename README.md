# PTT Registration System

ระบบลงทะเบียนสำหรับ PTT ทำเป็น Monorepo รวม API และ UI ไว้ด้วยกัน

**Tech Stack**
- **API**: Node.js + Express + MongoDB + Swagger
- **UI**: React + Vite + Tailwind CSS
- **DB**: MongoDB (รันผ่าน Docker)

---

## วิธีรัน

### Option 1 — รัน API + MongoDB ด้วย Docker (แนะนำ)

ต้องมี [Docker Desktop](https://www.docker.com/products/docker-desktop/) ติดตั้งไว้ก่อนนะ

```bash
cd ptt_registration_api

# copy ไฟล์ env
cp .env.example .env

# รัน
docker compose up
```

API จะขึ้นที่ `http://localhost:5001`

---

### Option 2 — รัน Manual (ไม่ใช้ Docker)

ต้องมี MongoDB รันอยู่บนเครื่องก่อน

**API**
```bash
cd ptt_registration_api
cp .env.example .env
npm install
npm run dev
```

**UI** (เปิด terminal ใหม่)
```bash
cd ptt_registration_ui
npm install
npm run dev
```

UI จะขึ้นที่ `http://localhost:5173`

---

## หน้าต่างๆ ในระบบ

| หน้า | URL | รายละเอียด |
|------|-----|------------|
| หน้าลงทะเบียน | `/` | สำหรับ user ทั่วไปลงทะเบียน |
| หน้า Admin Login | `/admin/login` | เข้าสู่ระบบ admin |
| หน้า Admin Dashboard | `/admin/dashboard` | ดูรายการลงทะเบียนและตั้งค่า |

**Admin default credentials**
- Username: `admin`
- Password: `admin1234`

---

## API Docs

เข้าดู Swagger ได้ที่ `http://localhost:5001/api-docs`
