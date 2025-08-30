
de.js HTTP CRUD API

This project implements a simple CRUD (Create, Read, Update, Delete) API using Node.js and the built-in `http` module.  
It does not rely on external frameworks such as Express, providing a lightweight solution for learning and practicing core HTTP server functionality in Node.js.

---

## Features

- **Create** new items using `POST`.
- **Read** all items or a single item using `GET`.
- **Update** existing items using `PUT`.
- **Delete** items using `DELETE`.

---

## Endpoints

### GET `/`
- Returns all items.
- Example:
  ```bash
    curl http://localhost:8000/
    
