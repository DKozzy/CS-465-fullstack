# CS-465
Welcome to the CS-465 repository! This repository contains the full stack web application I developed as part of the CS-465 course at Southern New Hampshire University. This project focused on building a complete web application that serves both a customer-facing interface and an administrative single-page application (SPA).

The application demonstrates how frontend and backend systems interact through APIs, how data is managed using MongoDB, and how modern web applications implement security and scalable architecture.

## About the Course
CS-465 focuses on full stack web development using the MEAN stack (MongoDB, Express, Angular, and Node.js). The course emphasizes building both traditional server-rendered applications and modern single-page applications, while also integrating backend services, APIs, and authentication.

Key topics in this course:
- Full stack application architecture
- RESTful API development
- MongoDB and NoSQL database design
- Express and Node.js backend development
- Angular single-page application (SPA) development
- JSON data communication
- Authentication and security implementation
- Component-based UI design

## What You Will Find Here
This repository contains the Travlr Getaways application, which includes both customer and administrative functionality.

**Customer-Facing Application**
- Built using Express and Handlebars
- Server-side rendered pages
- Displays trip listings and travel information
- Uses backend routes and controllers to render content

**Administrator SPA**
- Built using Angular
- Communicates with backend API endpoints
- Allows creation, editing, and management of trip data
- Uses reusable components and services for clean structure

**Backend API**
- Built with Node.js and Express
- Provides RESTful endpoints (GET, POST, PUT, DELETE)
- Connects to MongoDB for data storage
- Handles authentication for secure admin access

## Why This Project Matters
This project simulates a real-world full stack application where both customers and administrators interact with the same system in different ways.

Instead of combining everything into one structure, the application separates concerns between frontend interfaces and backend services. This approach:
- Improves maintainability
- Enhances security through controlled API access
- Supports scalability as features grow
- Reduces duplication across the application

This structure reflects how modern web applications are designed in industry environments.

## Architecture
**Frontend Comparison (Express vs Angular SPA)**
This project uses two different frontend approaches: a traditional server-rendered application and a single-page application.

The Express frontend renders HTML pages on the server using Handlebars templates. Each time a user navigates to a new page, the server processes the request and sends back a complete HTML response. This approach is simple and effective for the customer-facing portion of the site.

The Angular SPA, on the other hand, loads once in the browser and dynamically updates content using API calls. Instead of refreshing pages, it updates specific components, making the experience faster and more interactive. This approach is ideal for administrative tasks where users need to frequently create, update, and manage data.

While Express provides simplicity and structure, Angular offers a more modern and responsive user experience.

**Why MongoDB (NoSQL) Was Used**
MongoDB was chosen because it stores data in a flexible, JSON-like format that integrates naturally with JavaScript-based applications.

Unlike relational databases, MongoDB does not require a fixed schema, which allows for easier updates and modifications to the data structure. This is especially useful in an application like this where trip data may evolve over time.

Using MongoDB also simplifies the process of sending data between the backend and frontend since both systems work with JSON.

## Functionality
**JSON vs JavaScript**
JSON (JavaScript Object Notation) is a lightweight data format used for transferring data, while JavaScript is the programming language used to build application logic.

In this project, JSON acts as the communication layer between the frontend and backend. The backend sends trip data as JSON through API endpoints, and the Angular frontend consumes that data and displays it to users.

This separation allows both parts of the application to work independently while still staying connected.

**Refactoring and Reusable UI Components**
Throughout the project, I refactored code to improve organization and efficiency. One major improvement was moving API calls into Angular services instead of placing them directly inside components. This made the code more modular and easier to maintain.

I also created reusable UI components, such as trip cards and listing views. Instead of rewriting the same code multiple times, these components could be reused across the application.

The benefits of reusable components include:

- Cleaner and more readable code
- Easier updates and maintenance
- Reduced duplication
- Improved scalability for future development

## Testing
**API Methods, Endpoints, and Security**
Testing API endpoints is a critical part of full stack development. Each endpoint is responsible for handling a specific type of request, such as retrieving data (GET), creating data (POST), updating data (PUT), or deleting data (DELETE).

I used tools like Postman to test these endpoints and verify that they returned the correct responses and status codes. This ensured that the backend was functioning properly and that data was being handled correctly.

Security added additional complexity to testing. With authentication implemented, certain endpoints require valid credentials before access is granted. This means testing must include both authorized and unauthorized scenarios to ensure proper access control.

Understanding how methods, endpoints, and security work together helped ensure that the application is both functional and secure.

## Reflection
**Maintainable and Adaptable Development**
This course reinforced the importance of separating frontend and backend responsibilities in order to build maintainable and scalable applications. By using APIs and structured components, I was able to keep the application organized and easier to update.

**Problem-Solving Approach**
When approaching this project, I focused on understanding how each part of the system connects, rather than just solving isolated problems. Compared to previous assignments, this required more planning around architecture, data flow, and system design.

In the future, I would continue to:

- Design systems with separation of concerns
- Plan API structure before implementation
- Consider scalability early in development
- Focus on clean and modular code

## Future Applications
There are several possible improvements that could be made to this application:

- Enhanced authentication (role-based access control)
- Improved UI design and user experience
- Deployment to a live hosting environment
- Additional filtering and search functionality
- Expanded API features

The current architecture supports these improvements without requiring a complete redesign.
