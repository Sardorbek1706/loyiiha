import pool from "../config/database.js";

async function getAllPhones(req, res) {
  try {
    const { rows } = await pool.query(`
      SELECT p.*, b.name AS brand_name, m.name AS model_name
      FROM phone p
      JOIN brand b ON p.brand_id=b.id
      JOIN model m ON p.model_id=m.id
      ORDER BY p.id DESC
    `);
    return res.json({ success: true, data: rows });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function getPhone(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(`
      SELECT p.*, b.name AS brand_name, m.name AS model_name
      FROM phone p
      JOIN brand b ON p.brand_id=b.id
      JOIN model m ON p.model_id=m.id
      WHERE p.id=$1
    `, [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Phone not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function getPhonesByModel(req, res) {
  try {
    const { model_id } = req.params;
    const { rows } = await pool.query("SELECT * FROM phone WHERE model_id=$1 ORDER BY id DESC", [model_id]);
    return res.json({ success: true, data: rows });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function createPhone(req, res) {
  try {
    const { name, price, brand_id, model_id, color, display, ram, memory } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO phone (name, price, brand_id, model_id, color, display, ram, memory)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [name, price, brand_id, model_id, color, display, ram, memory]
    );
    return res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function updatePhone(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    const keys = Object.keys(data);
    if (!keys.length) return res.status(400).json({ success: false, error: "No data provided" });
    const values = Object.values(data);
    const set = keys.map((k,i) => `${k}=$${i+1}`).join(', ');
    const { rows } = await pool.query(`UPDATE phone SET ${set} WHERE id=$${keys.length+1} RETURNING *`, [...values, id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Phone not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function deletePhone(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query("DELETE FROM phone WHERE id=$1 RETURNING *", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Phone not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export { getAllPhones, getPhone, getPhonesByModel, createPhone, updatePhone, deletePhone };
