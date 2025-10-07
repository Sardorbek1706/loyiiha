import pool from "../config/database.js";

async function getAllBrands(req, res) {
  try {
    const { rows } = await pool.query("SELECT * FROM brand ORDER BY id DESC");
    return res.json({ success: true, data: rows });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function getBrand(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query("SELECT * FROM brand WHERE id=$1", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Brand not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function createBrand(req, res) {
  try {
    const { name } = req.body;
    const { rows } = await pool.query("INSERT INTO brand (name) VALUES($1) RETURNING *", [name]);
    return res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    if (err.code === "23505") return res.status(400).json({ success: false, error: "Brand already exists" });
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function updateBrand(req, res) {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const { rows } = await pool.query("UPDATE brand SET name=$1 WHERE id=$2 RETURNING *", [name, id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Brand not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function deleteBrand(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query("DELETE FROM brand WHERE id=$1 RETURNING *", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Brand not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export { getAllBrands, getBrand, createBrand, updateBrand, deleteBrand };
