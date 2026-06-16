import sqlite3 from "sqlite3";
import { Database } from "sqlite";
export interface Produto {
    id?: number;
    nome: string;
    quantidade: number;
    validade: string;
    status_id: number;
    status_nome?: string;
}
export declare function openDB(): Promise<Database<sqlite3.Database, sqlite3.Statement>>;
export declare function create(): Promise<void>;
export declare function getProduct(): Promise<Produto[]>;
export declare function addProduct(prod: Produto): Promise<void>;
export declare function deleteProduct(id: number): Promise<void>;
//# sourceMappingURL=db.d.ts.map