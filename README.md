# CareerConnect API (Decodelabs project 2)

A beginner Express.js REST API for an internship portal: student registration and login, internship listings and applications. Part of the CareerConnect series built during the Decodelabs full-stack internship. It follows [project 1](https://github.com/shreeyasriram10/deco-project-1) (landing page) and comes before [project 3](https://github.com/shreeyasriram10/decodelabs-project-3) (MySQL).

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)

## Getting started
```bash
npm install
npm start            # http://localhost:3000  (PORT env var optional)
```
Data is kept **in memory** (arrays), so everything resets when the server restarts. The server is set up to serve a frontend from `public/`, but that folder is not committed yet, so only the API works.

## API
| Method | Endpoint | Body / query | Purpose |
|---|---|---|---|
| GET | `/api/internships` | – | List the three sample internships |
| POST | `/api/register` | `name, email, password` | Register a student |
| POST | `/api/login` | `email, password` | Log in (returns name and email) |
| POST | `/api/apply` | `studentEmail, internshipId, role` | Apply to an internship |
| GET | `/api/applications` | `?email=` | List a student's applications |

## Limitations (learning project)
Passwords are stored in plain text, there are no sessions or tokens, and any caller can list applications by email. Project 3 adds bcrypt hashing and a database.

Built by [Shreeya S](https://github.com/shreeyasriram10) during the Decodelabs internship. License: not yet specified.
