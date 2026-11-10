# ReLoop Tunisia ♻️

## 1. Project Overview

**ReLoop Tunisia** is a Spring Boot application that promotes the circular economy in Tunisia by encouraging people to reuse, sell, donate, and repair second-hand products.

The platform allows users to:
- Publish second-hand items for sale or donation.
- Browse available listings by category and city.
- Reserve available items.
- Find repair workshops.
- Submit repair requests.
- Rate and review workshops.

The main goal is to reduce waste, extend product lifetimes, and encourage sustainable consumption.

## 2. Technologies Used

- Java 27
- Spring Boot 4.1.2
- Spring Data JPA
- Hibernate
- MySQL 8
- Gradle
- Jakarta Validation
- BCrypt password hashing
- Postman
- IntelliJ IDEA

## 3. Database Entities

The project contains seven main entities:

| Entity | Description |
|---|---|
| User | Stores user information |
| Category | Groups listings into categories |
| Listing | Represents an item available for sale or donation |
| Reservation | Stores item reservations |
| Workshop | Stores repair workshop information |
| RepairRequest | Represents a user's repair request |
| Review | Stores workshop ratings and comments |

## 4. Entity Relationships

- One User can create many Listings.
- One Category can contain many Listings.
- One User can make many Reservations.
- One Listing can have many Reservations.
- One User can submit many RepairRequests.
- One Workshop can receive many RepairRequests.
- One User can write many Reviews.
- One Workshop can receive many Reviews.

## 5. REST API Endpoints

| Entity | Endpoint |
|---|---|
| Users | `/api/users` |
| Categories | `/api/categories` |
| Listings | `/api/listings` |
| Reservations | `/api/reservations` |
| Workshops | `/api/workshops` |
| Repair Requests | `/api/repair-requests` |
| Reviews | `/api/reviews` |

Each entity supports CRUD operations:
- POST: Create
- GET: Read
- PUT: Update
- DELETE: Delete

## 6. Custom Queries

The project includes three custom database queries:

**1. Search available listings by category and city**

`GET /api/listings/search?categoryName=Electronics&city=Tunis`

Finds available items matching a category and city.

**2. Find workshops ordered by average rating**

`GET /api/workshops/top-rated`

Returns workshops ordered by their average review rating.

**3. Find reservations by user**

`GET /api/reservations/user/{userId}`

Returns all reservations belonging to a specific user.

## 7. Validation and Error Handling

The application uses Jakarta Validation to validate incoming data, including:
- Required fields.
- Valid email addresses.
- Minimum password length.
- Non-negative listing prices.
- Ratings between 1 and 5.

A global exception handler provides structured error responses for validation errors, missing resources, invalid JSON, and database conflicts.

Passwords for newly created or updated users are hashed using BCrypt.

## 8. How to Run the Project

### Requirements
- Java 27
- MySQL 8
- IntelliJ IDEA

### Database Setup

Create a MySQL database named:

`reloop_tunisia`

Configure the database password using a Windows environment variable named `DB_PASSWORD`.

The application uses the following database configuration:
- Database: `reloop_tunisia`
- Username: `root`
- Port: `3306`

### Run the Application

1. Open the project in IntelliJ IDEA.
2. Make sure MySQL is running.
3. Run the Gradle task `bootRun`.
4. The application starts at:

`http://localhost:8081`

## 9. API Testing

The REST API was tested using Postman.

Tests include:
- Creating, retrieving, updating, and deleting records.
- Testing custom queries.
- Testing validation errors.
- Testing missing resources.
- Testing password hashing.

## 10. Project Structure

```text
src/
 └── main/
     ├── java/com/reloop/tunisia/
     │   ├── config/
     │   ├── controller/
     │   ├── exception/
     │   ├── model/
     │   ├── repository/
     │   ├── service/
     │   └── ReLoopTunisiaApplication.java
     └── resources/
         └── application.properties
```

## 11. Project Objective

ReLoop Tunisia aims to support sustainable development by making reuse, donation, and repair more accessible to people in Tunisia.

**ReLoop Tunisia — Give products a second life! ♻️**