import "dotenv/config";
import { createApp } from "./app.js";
import { connectDB } from "./config/db.js";

const port = Number(process.env.PORT) || 5000;
const app = createApp();

await connectDB();

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});
