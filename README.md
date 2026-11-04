# ToDone — Task Manager

A multi-user task management web app built with **Python** and **Flask**. Each user has a secure account and a private task list where they can add, describe, edit, complete, and clear tasks.

---

## Technology

| Area | Technology |
| --- | --- |
| Language | Python 3 |
| Web Framework | Flask |
| ORM | SQLAlchemy (through Flask-SQLAlchemy) |
| Database | SQLite |
| Security | Werkzeug password hashing, server-side sessions |
| Front End | HTML5, CSS3, JavaScript, Jinja2 templates |

---

## Features

- **User accounts:** sign up, log in, and log out. Passwords are stored as salted hashes (`generate_password_hash` and `check_password_hash`), never as plain text.
- **Private task lists:** every task is linked to its owner through a foreign key, and users only ever see their own tasks.
- **Task management:** create tasks with an optional description, edit them, and mark them complete or incomplete.
- **Bulk clean-up:** clear all completed tasks in one action.
- **Timestamps:** each task records when it was created.
- **Interactive front end:** JavaScript handles client-side interactions.
- **Database utility:** `recreate_db.py` rebuilds the schema during development.

---

## Data Model

| Model | Fields |
| --- | --- |
| `User` | id, username (unique), password (hashed) |
| `Task` | id, content, description, completed, date_created, user_id (FK) |

---

## Concepts Demonstrated

Authentication and secure password storage, session management, data access scoped to each user, relational modelling, create, read, update, and delete operations through an ORM, and server-side rendering.

---

## Running Locally

```bash
cd "TODONE-main/version 1.2/TODONE"
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Then open `http://127.0.0.1:5000`.

---

## Author

**Reyan Fethi**
