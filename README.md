# Cisco Simplilearn Training Projects

A collection of Python, FastAPI, Django, React, Node.js, database, AI, DevOps, and microservices projects completed during Cisco Simplilearn training.

The projects are independent and may use different frameworks, dependencies, databases, and Python environments. Run a project from its own directory rather than using one global setup for every application.

## Project Index

| Area | Projects | Main technology |
|---|---|---|
| React applications | `ReactProjects/counter-app`, `ReactProjects/employee-app`, `ReactProjects/employee-management-api` | React, Vite, FastAPI |
| Employee applications | `Employee-Management`, `Employee-CRUD-Mongo`, `Employee-Logs`, `Django-Project` | React, Express, MongoDB, Django, REST |
| Network applications | `NetPulse`, `Netpulse-django` | FastAPI, Django, React, PostgreSQL/SQLite |
| AI applications | `Food-AI-Capstone-Project`, `CISCO/P3-AI`, `CISCO/P3-AI/~/SingleAgentExample`, `CISCO/P3-AI/~/MultiAgentExample` | FastAPI, RAG, LangChain, GenAI |
| Microservices | `microservices/APIGateway`, `microservices/DepartmentService`, `microservices/EmployeeService`, `microservices/Frontend` | FastAPI, React, API Gateway |
| Security | `P4-Security` | FastAPI, security examples |
| Django applications | `Django-Project`, `Netpulse-django` | Django, Django REST Framework |
| Python learning examples | `CISCO/MyfirstAPI`, `CISCO/P3-AI`, `CommerceHub`, `BankingApplication-Logs`, `P4-Security` | Python, FastAPI, Flask |

## Main Applications

### Django Employee Directory

**Directory:** `Django-Project`

Django REST employee directory with CRUD APIs, Swagger/OpenAPI documentation, a static frontend, validation, and Django tests.

```bash
cd Django-Project
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python manage.py migrate
.venv/bin/python manage.py runserver
.venv/bin/python manage.py test
```

Open `http://127.0.0.1:8000/`.

### NetPulse Django

**Directory:** `Netpulse-django`

Django network inventory dashboard with device filtering, dashboard statistics, seed data, and Django tests.

```bash
cd Netpulse-django
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python manage.py migrate
.venv/bin/python manage.py seed_devices
.venv/bin/python manage.py runserver
.venv/bin/python manage.py test
```

Open `http://127.0.0.1:8000/`.

### NetPulse API and React Dashboard

**Directories:** `NetPulse`, `NetPulse/frontend`

FastAPI network inventory application with a React and TypeScript dashboard.

```bash
cd NetPulse
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/uvicorn app.main:app --reload

cd frontend
npm install
npm run dev
npm run build
```

Open `http://127.0.0.1:8000/docs` for the API and `http://localhost:5173` for the frontend.

### Employee Management

**Directories:** `Employee-Management/Backend`, `Employee-Management/frontend`

Full-stack employee management application using Express, React, TypeScript, Vite, and MongoDB.

```bash
cd Employee-Management/Backend
npm install
node server.js

cd ../frontend
npm install
npm run dev
npm run build
```

Configure the MongoDB connection in `Employee-Management/Backend/config` before starting the backend.

### Food AI Capstone

**Directory:** `Food-AI-Capstone-Project`

FastAPI food assistant with authentication, database repositories, RAG knowledge retrieval, agents, and a browser frontend.

```bash
cd Food-AI-Capstone-Project
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/uvicorn app.main:app --reload
.venv/bin/python -m pytest -q
```

Open `http://127.0.0.1:8000/docs`.

### Microservices Employee System

**Directory:** `microservices`

API gateway, department service, employee service, and React frontend.

```bash
cd microservices
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt

cd Frontend
npm install
npm run dev
npm run build
```

Start the API gateway and each service separately before using the frontend.

### React Practice Applications

**Directories:** `ReactProjects/counter-app`, `ReactProjects/employee-app`

```bash
cd ReactProjects/counter-app
npm install
npm run dev
npm run build

cd ../employee-app
npm install
npm run dev
npm run build
```

## Other Projects

- `CISCO/MyfirstAPI`: FastAPI employee/product API exercises and static frontend
- `CISCO/P3-AI`: AI chatbot, calculator, employee, and frontend examples
- `CISCO/P3-AI/~/SingleAgentExample`: Single-agent FastAPI application
- `CISCO/P3-AI/~/MultiAgentExample`: Multi-agent FastAPI application
- `CISCO/P3-AI/~/ToDoList`: Flask and Jinja to-do application
- `CISCO/P3-AI/~/College_Management2`: College management APIs and alert tools
- `CISCO/P3-AI/college management`: College chat application and frontend
- `P4-Security`: FastAPI security and security-tool UI
- `Employee-CRUD-Mongo`: FastAPI and MongoDB employee CRUD API
- `Employee-Logs`: FastAPI employee application with logging
- `CommerceHub`: Python service, repository, and model exercises
- `BankingApplication-Logs`: Banking application logging exercise
- `ReactProjects/employee-management-api`: FastAPI employee management API used with React employee applications

## Requirements

### Python

- Python 3.10 or newer
- Separate virtual environments are recommended for Django projects
- Some AI projects require API keys or external database services
- Database-backed projects may require MongoDB or MySQL

### Node.js

- Node.js 18 or newer
- npm
- MongoDB for the Employee Management backend

Use each project's local `requirements.txt` or `package.json` rather than assuming every application shares the same environment.

## Test and Build Commands

Run tests from the project that owns them:

```bash
# Django employee project
cd Django-Project
.venv/bin/python manage.py test

# NetPulse Django project
cd Netpulse-django
.venv/bin/python manage.py test

# Project-local pytest suites
cd Food-AI-Capstone-Project
.venv/bin/python -m pytest -q

# React/Vite applications
cd ReactProjects/counter-app && npm run build
cd ReactProjects/employee-app && npm run build
cd microservices/Frontend && npm run build
cd Employee-Management/frontend && npm run build
cd NetPulse/frontend && npm run build
```

Project-local pytest runs are preferred. Running every test at the repository root can create duplicate module-name and import-path collisions in this multi-project workspace.

## Repository Content to Exclude

Before pushing, add or verify a root `.gitignore` containing at least:

```gitignore
.venv/
venv/
__pycache__/
*.py[cod]
.env
.env.*
node_modules/
dist/
build/
*.sqlite3
.pytest_cache/
coverage/
.DS_Store
```

Do not commit database credentials, API keys, virtual environments, generated dependencies, or local build output.

## Push to GitHub

```bash
cd Cisco_SimpliLearn_Training
git init
git add .
git status
git commit -m "Initial commit: Cisco Simplilearn training projects"
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

If the repository already has a remote:

```bash
git remote -v
git remote set-url origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

## Validation Status

- Django Employee Directory: 16 tests passing
- NetPulse Django: 10 tests passing
- Food AI Capstone: 25 tests passing
- College chat applications: 15 tests passing in each suite
- React/Vite applications: production builds passing

Exact test totals vary by project and local test discovery mode. Run each project suite locally after dependency or configuration changes.
