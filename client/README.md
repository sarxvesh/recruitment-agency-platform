# SSM – Frontend (Client)

React 19 + Vite frontend for the SSM platform.

## Setup

```bash
cp .env.example .env
# Edit .env with your backend API URL
npm install
npm run dev
```

## Available Scripts

| Script         | Description                          |
|----------------|--------------------------------------|
| `npm run dev`  | Start Vite dev server (port 5173)    |
| `npm run build`| Build for production                 |
| `npm run preview` | Preview production build          |
| `npm run lint` | Run ESLint                           |

## Environment Variables

| Variable        | Description                    | Default                        |
|-----------------|--------------------------------|--------------------------------|
| `VITE_API_URL`  | Backend API base URL           | `http://localhost:5000/api`    |

## Tech Used

- React 19, React Router v7
- Tailwind CSS v3
- Framer Motion
- Axios
