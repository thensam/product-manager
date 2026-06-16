import { Router } from "express";
import { getProduct, addProduct, deleteProduct } from "./db.js";
const rout = Router();
rout.get("/", async (req, res) => {
    const produtos = await getProduct();
    res.json(produtos);
});
rout.post("/", async (req, res) => {
    await addProduct(req.body);
    res.sendStatus(201);
});
rout.delete("/", async (req, res) => {
    const id = req.body.id;
    if (!id) {
        res.sendStatus(400);
        return;
    }
    await deleteProduct(Number(id));
    res.sendStatus(204);
});
export default rout;
//# sourceMappingURL=routes.js.map