# Student Registry

Express/Handlebars project that captures student details (name, class roll, department, year, semester, address) and renders them in a table while persisting the data into a MySQL database.

## Setup

### Project initialization

1. Clone the repository and move into the project directory:

   ```bash
   git clone https://github.com/TanimSk/StudentRegistryExpress.git
   cd StudentRegistryExpress
   ```

2. Install the Node.js dependencies:

   ```bash
   npm install
   ```

3. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

4. Open `.env` and verify the database settings. The example file uses:

   ```env
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=''
   DB_NAME=students_registry
   PORT=3000
   ```

5. Ensure MySQL is running locally and the configured user can create databases and tables.

6. Start the server:

   ```bash
   npm start
   ```

7. Open the app in your browser:

   ```text
   http://localhost:3000/
   ```

The database and `students` table are created automatically on the first run.

For development with automatic restarts, run:

```bash
npm run dev
```

## Usage

- Open `http://localhost:3000/` and submit the student form. All stored records appear below in a responsive table.
- Validation prevents missing fields and enforces ranges for year (1-5) and semester (1-2). Errors appear inline.

## Production notes

- Static assets live in `public/`.
- Database initialization lives in `src/config/db.js` and is re-used via the shared `pool` instance.
- Routes/controllers follow a minimal layered structure (`routes/`, `controllers/`, `models/`).
