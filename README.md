# hote_management
Hotel Booking System
Purpose
The Hotel Booking System is a web-based application designed to streamline hotel operations by managing customer records and room bookings. It provides a centralized platform for staff to register new guests, view current occupants, and schedule future stays efficiently. 

Key Features

Customer Management: Add new customers with contact details and view a complete list of registered guests. 
Booking Creation: Link customers to specific rooms with defined check-in and check-out dates. 
Dynamic Search: Look up specific bookings instantly using a Customer ID. 
Modern UI: A responsive, glassmorphism-inspired interface using CSS grid and backdrop filters. 

Files in this Repository
index.html: The front-end interface containing the HTML structure, CSS styling, and JavaScript logic. 
server.py: (Ensure your Python backend is named this) The FastAPI/Flask server handling API requests.
database.db: The SQLite database file storing customer and booking data. 
requirements.txt: List of Python dependencies needed to run the project.

Installation and Execution
Clone the repository:

Bash
git clone [Your GitHub Link]
Install dependencies:

Bash
pip install -r requirements.txt
Run the backend server:

Bash
python server.py
Open the application: Open index.html in any modern web browser. 


Example Usage

Add a Customer: Fill in the Name, Email, and Phone fields in the "Add Customer" box and click "Add Customer." 
Create a Booking: Enter the Customer ID, Room ID, and dates (YYYY-MM-DD), then click "Create Booking." 
