import pool from "../config/database.js";

async function getAllModels(req, res) {
  try {
    const { rows } = await pool.query("SELECT m.*, b.name AS brand_name FROM model m JOIN brand b ON m.brand_id=b.id ORDER BY m.id DESC");
    return res.json({ success: true, data: rows });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function getModel(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query("SELECT * FROM model WHERE id=$1", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Model not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function getModelsByBrand(req, res) {
  try {
    const { brand_id } = req.params;
    const { rows } = await pool.query("SELECT * FROM model WHERE brand_id=$1 ORDER BY id DESC", [brand_id]);
    return res.json({ success: true, data: rows });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function createModel(req, res) {
  try {
    const { brand_id, name } = req.body;
    const { rows } = await pool.query("INSERT INTO model (brand_id, name) VALUES($1, $2) RETURNING *", [brand_id, name]);
    return res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function updateModel(req, res) {
  try {
    const { id } = req.params;
    const { brand_id, name } = req.body;
    const { rows } = await pool.query("UPDATE model SET brand_id=$1, name=$2 WHERE id=$3 RETURNING *", [brand_id, name, id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Model not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function deleteModel(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query("DELETE FROM model WHERE id=$1 RETURNING *", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Model not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export { getAllModels, getModel, getModelsByBrand, createModel, updateModel, deleteModel };
