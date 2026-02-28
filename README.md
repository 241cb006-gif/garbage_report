npm start

# Citizen Complaints Management App

Welcome! This is a simple web application that helps citizens submit complaints and lets administrators manage them. This guide will help you set up and understand the project, even if you are new to web development.

---

## What does this app do?

- **Citizens** can:
  - Submit complaints online
  - Check the status of their complaints

- **Admins** can:
  - View all complaints
  - Update and resolve complaints

- **Analytics**: See reports and data about complaints

---

## How does it work?

This app has two main parts:

1. **Frontend (client)**: What users see in their web browser (HTML, CSS, JavaScript)
2. **Backend (server)**: Handles data, authentication, and business logic (Node.js, Express)

---

## Project Structure (Folders)

```
APP/
│
├── client/         # Frontend code (what users see)
│   └── public/
│       ├── HTML files (admin.html, citizen.html, etc.)
│       ├── css/    # Styles
│       └── js/     # Frontend scripts
│
├── server/         # Backend code (handles data and logic)
│   ├── server.js   # Main server file
│   ├── schema.sql  # Database structure
│   ├── db-init.js  # (Optional) Fills database with sample data
│   ├── config/     # Database connection settings
│   ├── controllers/# Logic for authentication and complaints
│   ├── middleware/ # Code that runs before routes
│   ├── routes/     # API endpoints
│   └── uploads/    # Where uploaded files are stored
└── README.md       # This file
```

---

## What do you need to run this app?

1. **Node.js** (version 14 or higher)
2. **npm** (comes with Node.js)
3. **A database** (the app uses SQLite or MySQL; see `schema.sql`)

---

## Step-by-step Setup Guide

### 1. Download the Project

If you have Git:
```
git clone <repository-url>
cd APP
```
Or just download and unzip the project folder.

### 2. Install the Needed Packages

Open a terminal and run these commands:

**For the client (frontend):**
```
cd client
npm install
```

**For the server (backend):**
```
cd ../server
npm install
```

### 3. Set Up the Database

- Open the file `server/schema.sql` and follow the instructions inside to create the database tables.
- If you want, run `db-init.js` to add some sample data.
- Check `server/config/db.js` to make sure the database settings are correct for your computer.

### 4. Start the App

**Start the backend server:**
```
cd server
node server.js
```

**Start the frontend (optional):**
You can open `client/public/index.html` in your browser, or use a tool like `npm start` if set up.

### 5. Open the App in Your Browser

- For citizens: [http://localhost:PORT/citizen.html](http://localhost:PORT/citizen.html)
- For admins: [http://localhost:PORT/admin.html](http://localhost:PORT/admin.html)
- For analytics: [http://localhost:PORT/analytics.html](http://localhost:PORT/analytics.html)

Replace `PORT` with the number shown in your terminal (default is usually 3000).

---

## Common Questions

**Q: I don't know Node.js. Can I still use this?**
A: Yes! Just follow the steps above. Node.js is needed to run the backend, but you don't need to write code to get started.

**Q: Where do I change the database settings?**
A: In `server/config/db.js`.

**Q: How do I add a new complaint?**
A: Open `citizen.html` in your browser and fill out the form.

**Q: How do I log in as admin?**
A: Open `admin.html` and use the login form. (Default admin credentials may be in the database or ask your project admin.)

---

## Want to Help Improve This App?

1. Fork or copy the project
2. Make your changes
3. Share your changes or open a pull request

---

## License
This project is open source and free to use (MIT License).

---

## Need Help?
If you have questions, ask your teacher, project admin, or open an issue in the project repository.
