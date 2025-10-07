import pool from "../config/database.js";

async function getAllCustomers(req, res) {
  try {
    const { rows } = await pool.query("SELECT * FROM customer ORDER BY id DESC");
    return res.json({ success: true, data: rows });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function getCustomer(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query("SELECT * FROM customer WHERE id=$1", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Customer not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function createCustomer(req, res) {
  try {
    const { name, phone_number } = req.body;
    const { rows } = await pool.query("INSERT INTO customer (name, phone_number) VALUES($1,$2) RETURNING *", [name, phone_number]);
    return res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    if (err.code === "23505") return res.status(400).json({ success: false, error: "Phone number already exists" });
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function updateCustomer(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    const keys = Object.keys(data);
    if (!keys.length) return res.status(400).json({ success: false, error: "No data provided" });
    const values = Object.values(data);
    const set = keys.map((k,i) => `${k}=$${i+1}`).join(', ');
    const { rows } = await pool.query(`UPDATE customer SET ${set} WHERE id=$${keys.length+1} RETURNING *`, [...values, id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Customer not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function deleteCustomer(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query("DELETE FROM customer WHERE id=$1 RETURNING *", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Customer not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export { getAllCustomers, getCustomer, createCustomer, updateCustomer, deleteCustomer };
