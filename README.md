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


### Hasil Deploy (hanya front end)

https://queuecut.vercel.app/login

## Dokumentasi isi page
### login page 
<img width="937" height="804" alt="image" src="https://github.com/user-attachments/assets/d7bf042b-1ae9-482b-9a9b-80ecefb19ef6" />
### membuat pesanan, di sebelah kanan atas bisa logout  
<img width="1092" height="610" alt="image" src="https://github.com/user-attachments/assets/452270d9-9ad4-4ccb-997d-69764c140c8d" />
### login sebagai admin(barber) dan menyelesaikan pesanan
<img width="659" height="737" alt="image" src="https://github.com/user-attachments/assets/6a03b6dc-b978-4ead-91d6-0841d140386a" />
### dashboard admin(terdapat pesanan yang dibuat oleh akun customer christiano)
<img width="1156" height="416" alt="image" src="https://github.com/user-attachments/assets/71be71d1-f5d0-46d9-8df0-b43c3f4a94d5" />
### dapat mengupdate status
<img width="427" height="109" alt="image" src="https://github.com/user-attachments/assets/d5e47409-5207-4f92-8f6b-f017c719dad1" />
### bisa mengupload model rambut 
<img width="931" height="481" alt="image" src="https://github.com/user-attachments/assets/bb59857d-6346-456c-9113-a6083d9696d7" />
### selesai
<img width="1228" height="386" alt="image" src="https://github.com/user-attachments/assets/34bbaf49-30b3-44a8-9805-042d6a41901a" />



