# HR Dashboard

## SQL Server setup

1. Install SQL Server and SQL Server Management Studio. Start the SQL Server service and enable TCP/IP on port `1433` in SQL Server Configuration Manager.
2. Open `database/schema.sql` in SSMS and execute it. Replace the placeholder email and bcrypt hash before executing the final `INSERT`.
3. Copy `.env.example` to `.env` and set `DB_SERVER`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`. Do not commit `.env`.
4. Install dependencies with `npm install`.
5. Start the API with `npm run server`.
6. In another terminal, start Vite with `npm run dev`, or run both with `npm run dev:full`.

The frontend uses `VITE_API_URL` when provided and otherwise calls `http://localhost:4000/api`. Authentication, employees, attendance, leave, payroll, recruitment, and reports are loaded from SQL Server. The old demo arrays and browser-storage data are no longer used by the live pages.

### Create a password hash

After dependencies are installed, run this command and paste its output into `database/schema.sql`:

```powershell
node -e "console.log(require('bcryptjs').hashSync('YourStrongPassword', 12))"
```

Use a strong SQL Server login and application database user in real deployments rather than the `sa` account. Grant the application user only the permissions required for the tables and stored procedures used by the API.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
