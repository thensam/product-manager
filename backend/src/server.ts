import express from "express";
import productRoutes from "./routes.js";
import { create } from "./db.js";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());
app.use(express.static(join(__dirname, "../../")));
app.use("/produtos", productRoutes);

const PORT = 3000;

create().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor ativo em http://localhost:${PORT}`);
    });
});
