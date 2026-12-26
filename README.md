ONDITI Fashion & Tailoring

Elegance in Every Detail

1. Project Overview

ONDITI Fashion & Tailoring is a web-based fashion and tailoring management system designed to provide customers with an online platform to explore fashion products, request custom-made garments, book appointments and place orders.

The system also includes an administrative dashboard that allows the business owner and authorised administrators to manage products, orders, customers, appointments, inventory, payments and tailoring requests.

The platform focuses mainly on bespoke tailoring while also supporting ready-to-wear fashion products.

2. Project Objectives

- Develop a professional online presence for ONDITI Fashion & Tailoring.
- Allow customers to browse available fashion products.
- Enable customers to request customised garments.
- Provide an online appointment-booking system.
- Support online ordering and payment management.
- Allow administrators to manage products, stock and orders.
- Provide a centralised dashboard for monitoring business activities.
- Improve communication between customers and the tailoring team.

3. Technologies Used

Technology| Purpose
HTML5| Webpage structure
CSS3| Styling and responsive design
JavaScript| Frontend functionality
Node.js| Backend runtime
Express.js| Backend framework and API development
MySQL| Database management
MySQL Workbench| Database administration
mysql2| Node.js and MySQL connection
dotenv| Environment variable management
bcryptjs| Password hashing
jsonwebtoken| Authentication token management

4. Project Structure

fashion Brand/
│
├── frontend/
│   ├── index.html
│   ├── women.html
│   ├── men.html
│   ├── collections.html
│   ├── african.html
│   ├── bespoke.html
│   ├── appointment.html
│   ├── cart.html
│   ├── checkout.html
│   ├── tracking.html
│   ├── login.html
│   ├── register.html
│   ├── My Account.html
│   ├── about.html
│   ├── contact.html
│   ├── admin.html
│   ├── style.css
│   ├── script.js
│   └── images/
│
└── backend/
    ├── server.js
    ├── package.json
    ├── package-lock.json
    ├── .env
    └── .gitignore

The structure represents the intended organisation of the project. Existing assets should remain in their actual locations.

5. Database Design

The project uses a MySQL database named "onditi_fashion".

The database currently contains 15 tables:

1. users – Stores customer and administrator account information.
2. categories – Stores product categories and subcategories.
3. products – Stores product details and pricing.
4. product_images – Stores product image references.
5. product_variants – Stores product sizes, colours and stock quantities.
6. orders – Stores customer order information.
7. order_items – Stores individual products included in orders.
8. appointments – Stores customer appointment bookings.
9. tailoring_requests – Stores custom tailoring requests.
10. tailoring_measurements – Stores customer garment measurements.
11. payments – Stores payment records.
12. payment_transactions – Stores payment provider transaction information.
13. order_status_history – Tracks changes in order status.
14. product_stock_history – Records inventory changes.
15. product_reviews – Stores customer product reviews.

All 15 tables have been created. Sample and live business records have not yet been populated.

6. Key System Features

Customer Features

- Browse men's and women's fashion collections.
- Explore African-inspired ready-to-wear clothing.
- Request bespoke and customised garments.
- Book tailoring appointments.
- Register and log into customer accounts.
- Add products to a shopping cart.
- Place and track orders.
- View account information.

Administrator Features

The administrative dashboard is designed to include:

- Dashboard overview and business statistics.
- Product management.
- Category and collection management.
- Order management.
- Custom tailoring request management.
- Appointment management.
- Customer management.
- Payment monitoring.
- Inventory management.
- Customer reviews.
- Business reports.
- Dashboard settings and theme customisation.

The dashboard is being developed to support multiple administrator accounts.

7. Custom Tailoring and Payment Process

The system is designed to support the following bespoke tailoring workflow:

1. A customer submits a tailoring request.
2. The administrator reviews the design and requirements.
3. The customer receives a quotation and estimated completion date.
4. The customer approves the quotation.
5. The customer pays a 50% deposit.
6. The tailoring process begins.
7. The administrator updates the order's progress.
8. The customer pays the remaining 50% upon collection.

Supported payment methods planned

- M-Pesa.
- Bank transfer.
- Visa and Mastercard through a secure payment provider.
- PayPal for potential international transactions.

Payment integration and transaction verification will be implemented during backend development.

8. Installation and Setup

Prerequisites

Install the following software:

- Node.js
- npm
- MySQL Server
- MySQL Workbench
- Visual Studio Code (recommended)

Step 1: Clone or download the project

Open the project folder in Visual Studio Code.

Step 2: Set up the database

Open MySQL Workbench and create the database:

CREATE DATABASE IF NOT EXISTS onditi_fashion;

USE onditi_fashion;

Create the required database tables using the project's SQL scripts.

Step 3: Install backend dependencies

Open the terminal and navigate to the backend directory:

cd backend

Install the dependencies:

npm install

Step 4: Configure environment variables

Create a ".env" file inside the backend folder:

DB_HOST=localhost
DB_PORT=3307
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=onditi_fashion
PORT=3000

Replace "YOUR_MYSQL_PASSWORD" with your own local MySQL password.

Security: Never upload your ".env" file or share your database password publicly.

Step 5: Start the backend server

Inside the backend directory, run:

node server.js

The server should display:

ONDITI server running at http://localhost:3000

Step 6: Test the backend

Open the following address in your browser:

http://localhost:3000

Expected response:

ONDITI Fashion House backend is running!

Test the database connection:

http://localhost:3000/api/test-db

A successful connection should return a response confirming that the "onditi_fashion" database is connected.

9. Backend Dependencies

The project currently uses the following npm packages:

npm install express mysql2 dotenv cors

Authentication dependencies planned for the administrator and customer login system:

npm install bcryptjs jsonwebtoken

10. Development Status

The project is under active development.

Component| Status
Frontend website pages| Developed
ONDITI branding and styling| Developed
MySQL database| Created
Database tables| 15 created
Node.js backend setup| Completed
MySQL connection| Tested successfully
Admin dashboard design| Frontend foundation created
Admin authentication| Pending implementation
Dynamic product management| Pending implementation
Order management| Pending implementation
Tailoring management| Pending implementation
Appointment management| Pending implementation
Payment integration| Pending implementation
Reports and analytics| Pending implementation

11. Future Improvements

Planned improvements include:

- Secure administrator and customer authentication.
- Dynamic product uploads and image management.
- Database-connected dashboard statistics.
- Real-time order and inventory updates.
- Custom tailoring quotation and approval workflows.
- Appointment scheduling and management.
- M-Pesa payment integration.
- Customer notifications.
- Sales reports and analytics.
- Improved security and data validation.
- Website deployment and hosting.

12. Project Information

Project Name: ONDITI Fashion & Tailoring
Project Type: Fashion E-commerce and Tailoring Management System
Frontend: HTML, CSS and JavaScript
Backend: Node.js and Express.js
Database: MySQL
Development Environment: Visual Studio Code and MySQL Workbench

---

ONDITI Fashion & Tailoring – Elegance in Every Detail.
