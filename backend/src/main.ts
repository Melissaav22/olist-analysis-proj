// backend/src/main.ts

import express from 'express'


const app = express();
const PORT = parseInt(process.env.PORT ?? '3001', 10)

app.use(express.json());

app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT,'0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
})