# QueueCut — Barbershop Queue Management App

QueueCut adalah aplikasi manajemen antrian sederhana untuk barbershop yang masih menggunakan sistem antrian manual. Aplikasi ini membantu barber dan pelanggan memonitor antrian secara digital sehingga proses lebih efisien, rapi, dan terstruktur.

---

##  Problem Statement

Banyak barbershop masih menggunakan metode antrian manual seperti kertas, catatan, atau panggilan verbal. Hal ini menyebabkan:

- Waktu tunggu tidak pasti  
- Kerumunan pelanggan  
- Tidak ada catatan pelanggan  
- Alur kerja tidak efisien  
- Sulit memantau antrian aktif  

QueueCut hadir untuk menyelesaikan masalah tersebut.

---

##  Solution Overview

QueueCut menyediakan sistem antrian digital dengan fitur:

- Tambah pelanggan ke daftar antrian  
- Update status pelanggan (Waiting → In Service → Completed)  
- Hapus antrian yang selesai  
- UI modern dan responsif  
- Data tersimpan rapi di MongoDB  

Aplikasi ini cocok untuk barbershop kecil hingga menengah yang membutuhkan sistem sederhana namun efektif.

---

##  Tech Stack

### **Frontend**
- React (Vite)
- React Router
- Axios
- TailwindCSS

### **Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- CORS
- dotenv

---

## ✨ Features

- ✏️ **Create** pelanggan untuk masuk ke antrian  
- 📄 **Read** daftar antrian secara real-time  
- 🔧 **Update** status pelanggan  
- 🗑️ **Delete** antrian yang selesai  
- 🔗 Integrasi full antara frontend dan backend  
- 📦 REST API dengan Express  
- 📱 UI responsif  

---

## ⚙️ Installation & Setup

### **1. Clone Repository**
```bash
git clone https://github.com/cr766hi/queuecut.git
cd queuecut
```
### **2. Clone Repository**
```bash
cd queuecut-frontend
npm install
npm run dev
```
### **3. Install Backend**
```bash
cd queuecut-backend
npm install
npm run dev
```
### **4. Setup Environment Variables**
```bash
MONGO_URI=your_mongodb_connection_string
PORT=5000
```
### **5. Akses Aplikasi**
```bash
click link yang ada di terminal
```
