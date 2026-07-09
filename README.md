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

### Seed sample data

After configuring `.env` and starting MySQL, run the seeder to insert sample student records:

```bash
npm run seed
```

The seeder initializes the database if needed and skips records that already exist with the same student name and class roll.

## Usage

- Open `http://localhost:3000/` and submit the student form. All stored records appear below in a responsive table.
- Validation prevents missing fields and enforces ranges for year (1-5) and semester (1-2). Errors appear inline.

## Create a New Express App from Scratch

Use these steps to initialize a brand new Express project with a similar structure.

1. Create the project and initialize npm:

   ```bash
   mkdir my-express-app
   cd my-express-app
   npm init -y
   ```

2. Install production dependencies:

   ```bash
   npm install express dotenv helmet morgan
   ```

3. Install development tooling:

   ```bash
   npm install --save-dev nodemon
   ```

4. Create the project structure:

   ```text
   src/
     app.js
     server.js
     routes/
     controllers/
     models/
     config/
   .env
   .env.example
   .gitignore
   README.md
   ```

5. Add common npm scripts to `package.json`:

   ```json
   {
     "scripts": {
       "start": "node src/server.js",
       "dev": "nodemon src/server.js"
     }
   }
   ```

6. Create `src/app.js`:

   ```js
   const express = require('express');
   const helmet = require('helmet');
   const morgan = require('morgan');

   const app = express();

   app.use(helmet());
   app.use(morgan('tiny'));
   app.use(express.json());
   app.use(express.urlencoded({ extended: false }));

   app.get('/', (req, res) => {
     res.json({ message: 'Express app is running' });
   });

   module.exports = app;
   ```

7. Create `src/server.js`:

   ```js
   require('dotenv').config();

   const app = require('./app');

   const PORT = process.env.PORT || 3000;

   app.listen(PORT, () => {
     console.log(`Server listening on http://localhost:${PORT}`);
   });
   ```

8. Add `.env.example`:

   ```env
   PORT=3000
   ```

9. Start the app:

   ```bash
   npm run dev
   ```

## Implement JWT Auth in an Express System

These steps show the standard JWT flow for login and protected routes.

1. Install auth dependencies:

   ```bash
   npm install jsonwebtoken bcryptjs
   ```

2. Add JWT settings to `.env` and `.env.example`:

   ```env
   JWT_SECRET=replace_with_a_long_random_secret
   JWT_EXPIRES_IN=1h
   ```

3. Hash passwords before storing users:

   ```js
   const bcrypt = require('bcryptjs');

   async function hashPassword(password) {
     return bcrypt.hash(password, 12);
   }
   ```

4. Create a login controller that validates credentials and signs a token:

   ```js
   const bcrypt = require('bcryptjs');
   const jwt = require('jsonwebtoken');

   async function login(req, res, next) {
     try {
       const { email, password } = req.body;
       const user = await User.findByEmail(email);

       if (!user) {
         return res.status(401).json({ message: 'Invalid credentials' });
       }

       const passwordMatches = await bcrypt.compare(password, user.password_hash);

       if (!passwordMatches) {
         return res.status(401).json({ message: 'Invalid credentials' });
       }

       const token = jwt.sign(
         { sub: user.id, email: user.email },
         process.env.JWT_SECRET,
         { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
       );

       res.json({ token });
     } catch (error) {
       next(error);
     }
   }
   ```

5. Add JWT middleware for protected routes:

   ```js
   const jwt = require('jsonwebtoken');

   function requireAuth(req, res, next) {
     const authHeader = req.headers.authorization;
     const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

     if (!token) {
       return res.status(401).json({ message: 'Missing token' });
     }

     try {
       req.user = jwt.verify(token, process.env.JWT_SECRET);
       next();
     } catch (error) {
       res.status(401).json({ message: 'Invalid or expired token' });
     }
   }

   module.exports = requireAuth;
   ```

6. Protect routes with the middleware:

   ```js
   const express = require('express');
   const requireAuth = require('../middleware/requireAuth');

   const router = express.Router();

   router.get('/profile', requireAuth, (req, res) => {
     res.json({ user: req.user });
   });

   module.exports = router;
   ```

7. Send the token from clients with each protected request:

   ```http
   Authorization: Bearer <jwt-token>
   ```

Keep `JWT_SECRET` out of Git, always compare hashed passwords, and use HTTPS in production so bearer tokens are not exposed in transit.

## Production notes

- Static assets live in `public/`.
- Database initialization lives in `src/config/db.js` and is re-used via the shared `pool` instance.
- Routes/controllers follow a minimal layered structure (`routes/`, `controllers/`, `models/`).


https://drive.google.com/drive/u/0/folders/1KtesouGzZAtJ7c0puj0iVs6wPrpRe-d0
