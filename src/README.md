# NestJS Blog Authentication (JWT)

A simple and practical **JWT-based authentication system** built using **NestJS**.  
This project demonstrates user authentication and protected blog APIs using **Passport JWT**.

---

## Features

- User Registration
- User Login with JWT Token
- Password hashing using bcrypt
- JWT-based authentication
- Protected Blog API
- Modular NestJS architecture
- Tested using CMD (`curl`) – no Postman required

---

## Tech Stack

- Node.js
- NestJS
- TypeScript
- JWT (JSON Web Token)
- Passport & Passport-JWT
- bcrypt

---

## Project Structure
src/
│── auth/
│ ├── auth.controller.ts
│ ├── auth.service.ts
│ ├── auth.module.ts
│ ├── jwt.strategy.ts
│
│── users/
│ ├── users.controller.ts
│ ├── users.service.ts
│ ├── users.module.ts
│
│── blogs/
│ ├── blogs.controller.ts
│ ├── blogs.service.ts
│ ├── blogs.module.ts
│
│── app.module.ts
│── main.ts

