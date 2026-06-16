const tBody = document.getElementById("table-body");
const form = document.getElementById("form-product");

let selectedRow = null;
let selectedProductId = null;

async function renderTable() {
    const res = await fetch("/produtos");
    const data = await res.json();
    tBody.innerHTML = "";

    data.forEach((p) => {
        const tr = document.createElement("tr");
        tr.dataset.id = p.id;
        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.nome}</td>
            <td>${p.quantidade}</td>
            <td>${p.validade}</td>
            <td class="status-${p.status_id}">${p.status_nome}</td>
        `;
        tBody.appendChild(tr);
    });
}

tBody.addEventListener("click", (e) => {
    const clickedRow = e.target.closest("tr");
    if (!clickedRow) return;
    if (selectedRow) {
        selectedRow.classList.remove("row-selected");
    }
    selectedRow = clickedRow;
    selectedRow.classList.add("row-selected");
    selectedProductId = selectedRow.dataset.id;
    console.log("Selected Product ID:", selectedProductId);
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const product = {
        nome: document.getElementById("produto-nome").value,
        quantidade: Number(document.getElementById("produto-quantidade").value),
        validade: document.getElementById("produto-validade").value,
        status_id: Number(document.getElementById("produto-status").value),
    };

    try {
        const res = await fetch("/produtos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product),
        });
        if (res.ok) {
            form.reset();
            renderTable();
        } else {
            console.error("Erro ao salvar: status", response.status);
        }
    } catch (err) {
        console.error("Falha na rede ou servidor offline:", err);
    }
});

const deleteButton = document.getElementById("delete");
deleteButton.addEventListener("click", async () => {
    if (!selectedProductId) {
        alert("Selecione um produto para deletar.");
        return;
    }
    try {
        const res = await fetch("/produtos", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: selectedProductId }),
        });

        if (res.ok) {
            selectedRow = null;
            selectedProductId = null;
            await renderTable();
        } else {
            console.error("Erro ao deletar:", res.status);
        }
    } catch (err) {
        console.error("Erro de conexão:", err);
    }
});

renderTable();
