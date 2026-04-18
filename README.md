# 👤 Social Media Profile App

A premium, full-stack **User Profile Management** system built with **React Native (Expo)** and a robust **Node.js/MySQL** backend. Featuring a modern "Vibrant Purple" aesthetic and glassmorphic UI elements, this module offers real-time identity management and dynamic social engagement tracking.

---

## 📸 App Preview

<div align="center">
  <p align="center">
    <img src="https://img.sanishtech.com/u/386a322552b0cf743cb2711fdd761b2a.jpeg" width="250" style="border-radius: 20px; margin: 10px; border: 3px solid #9D50BB;" />
    <img src="https://img.sanishtech.com/u/5cc83ebfc22ad11864713116ad82c7a6.jpeg" width="250" style="border-radius: 20px; margin: 10px; border: 3px solid #9D50BB;" />
    <img src="https://img.sanishtech.com/u/f4bd0afb001533555f943e5bbb80f220.jpeg" width="250" style="border-radius: 20px; margin: 10px; border: 3px solid #9D50BB;" />
  </p>
</div>

---

## 🚀 Key Features

- **🎨 Vibrant Aura UI**: A high-energy design language featuring deep purple gradients, glassmorphism, and smooth entrance animations.
- **📝 Live Identity Management**: Seamlessly update user display names and bios with instant persistence to the MySQL database.
- **📊 Dynamic Stats Bar**: Real-time tracking of social engagement metrics including Followers, Following, and Visuals.
- **📳 Haptic Feedback**: Integrated tactile responses for a premium, high-end mobile user experience.
- **🖼️ Visual Portfolio Grid**: A responsive grid layout for showcasing user posts with interactive overlays.

---

## 🏗️ Project Architecture

The application follows a **Modular Three-Tier Architecture** for Task 7, ensuring clean separation between the user interface and the data persistence layer.

```mermaid
graph TD
    subgraph Client [📱 Mobile Client - React Native]
        UI[screens/Profile.js]
        Logic[Animation & State Management]
        API_Call[src/api/apiConfig.js]
    end

    subgraph Server [🚀 Backend Server - Node.js]
        Routes[Express.js API Endpoints]
        DB_Conn[MySQL2 Middleware]
    end

    subgraph Database [🗄️ Database - MySQL]
        Tables["users & posts Tables"]
    end

    UI --> Logic
    Logic --> API_Call
    API_Call -- HTTP Request --> Routes
    Routes --> DB_Conn
    DB_Conn -- SQL Query --> Tables
    Tables -- Data --> DB_Conn
    DB_Conn -- Response --> Routes
    Routes -- JSON --> API_Call
    API_Call --> UI
```

### **Component Breakdown**
- **Profile Module**: The primary UI engine managing entrance animations, form states, and pull-to-refresh interactions.
- **RESTful API**: A lightweight Node.js server handling specific Task 7 endpoints for profile retrieval and identity updates.
- **Database Storage**: A MySQL relational database (managed via XAMPP) with a schema optimized for user profiles and media posts.

---

## 🛠️ Tech Stack

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)

---

## ⚙️ Setup & Installation

### **1. Database Configuration**
1.  Start **MySQL** via XAMPP Control Panel.
2.  Create a new database named `beautify petals_db`.
3.  Import the SQL schema provided in `Task7/backend/setup_database.sql`.

### **2. Backend Installation**
```bash
cd Task7/backend
npm install
node server.js
```

### **3. Frontend Installation**
```bash
# From Task7 root
npm install
# Start Expo environment
npx expo start
```
> **Note:** Update the `BASE_URL` in `src/api/apiConfig.js` with your local IP to enable mobile device synchronization.

---

<p align="center"><b>Submitted by Rukhsar Jabeen</b></p>
