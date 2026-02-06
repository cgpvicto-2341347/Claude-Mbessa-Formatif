const pool = require("./db");

// Récupération de toutes les salutations
async function getAll() {
    const [rows] = await pool.query("SELECT * FROM salutations");
    return rows;
}

// Récupération de toutes les salutations pour une langue donnée
async function getByLangue(code_langue) {
    const [rows] = await pool.query(
        "SELECT * FROM salutations WHERE code_langue = ?",
        [code_langue]
    );
    return rows;
}

// Ajout d'une salutation
async function addSalutation(code_langue, langue, message) {
    const [result] = await pool.query(
        "INSERT INTO salutations (code_langue, langue, message) VALUES (?, ?, ?)",
        [code_langue, langue, message]
    );
    return result.insertId;
}

module.exports = { getAll, getByLangue, addSalutation };
