import 'dotenv/config'
import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 3000

app.use(express.json())
app.listen(PORT, () => {
    console.info(`El servidor esta corriendo en http//localhost:${PORT}`);
})

