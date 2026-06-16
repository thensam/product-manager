import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
export async function openDB() {
    return open({
        filename: "./database.db",
        driver: sqlite3.Database,
    });
}
export async function create() {
    const db = await openDB();
    await db.exec(`CREATE TABLE IF NOT EXISTS status_tipos (id INTEGER PRIMARY KEY, descricao TEXT NOT NULL);

        INSERT OR IGNORE INTO status_tipos (id, descricao) VALUES (0, 'Indisponivel'), (1, 'Disponivel'), (2, 'Vencido');

        CREATE TABLE IF NOT EXISTS
        produtos (id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        quantidade INTEGER DEFAULT 0,
        validade DATE,
        status_id INTEGER DEFAULT 1,
        FOREIGN KEY (status_id) REFERENCES status_tipos(id));`);
}
export async function getProduct() {
    const db = await openDB();
    return db.all("SELECT p.*, s.descricao as status_nome FROM produtos p JOIN status_tipos s ON p.status_id = s.id");
}
export async function addProduct(prod) {
    const db = await openDB();
    await db.run(`INSERT INTO produtos (nome, quantidade, validade, status_id) VALUES (?, ?, ?, ?)`, [
        prod.nome,
        prod.quantidade,
        prod.validade,
        prod.status_id,
    ]);
}
export async function deleteProduct(id) {
    const db = await openDB();
    await db.run("DELETE FROM produtos WHERE id = ?", [id]);
}
//# sourceMappingURL=db.js.map