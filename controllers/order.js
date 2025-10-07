import pool from "../config/database.js";

async function getAllOrders(req, res) {
  try {
    const { rows } = await pool.query(`
      SELECT o.*, c.name AS customer_name, c.phone_number
      FROM "order" o
      JOIN customer c ON o.customer_id = c.id
      ORDER BY o.id DESC
    `);
    return res.json({ success: true, data: rows });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function getOrder(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(`
      SELECT o.*, c.name AS customer_name, c.phone_number
      FROM "order" o
      JOIN customer c ON o.customer_id = c.id
      WHERE o.id=$1
    `, [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Order not found" });

    const { rows: items } = await pool.query(`
      SELECT od.*, p.name AS phone_name
      FROM order_detail od
      JOIN phone p ON od.phone_id = p.id
      WHERE od.order_id=$1
    `, [id]);

    return res.json({ success: true, data: { order: rows[0], items } });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function getOrdersByCustomer(req, res) {
  try {
    const { customer_id } = req.params;
    const { rows } = await pool.query("SELECT * FROM \"order\" WHERE customer_id=$1 ORDER BY id DESC", [customer_id]);
    return res.json({ success: true, data: rows });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function createOrder(req, res) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { customer_id, order_date, order_status, order_items } = req.body;

    const { rows: orderRows } = await client.query(
      `INSERT INTO "order" (customer_id, order_date, order_status) VALUES($1,$2,$3) RETURNING *`,
      [customer_id, order_date, order_status || 'pending']
    );
    const order = orderRows[0];
    let total = 0;

    for (const item of order_items) {
      const { phone_id, quantity } = item;
      const { rows: phoneRows } = await client.query("SELECT price FROM phone WHERE id=$1", [phone_id]);
      if (!phoneRows.length) throw new Error(`Phone id ${phone_id} not found`);
      const price = phoneRows[0].price;
      const line_total = Number(price) * Number(quantity);
      total += line_total;
      await client.query(
        `INSERT INTO order_detail (order_id, phone_id, quantity, price, line_total) VALUES($1,$2,$3,$4,$5)`,
        [order.id, phone_id, quantity, price, line_total]
      );
    }

    await client.query("UPDATE \"order\" SET total_price=$1 WHERE id=$2", [total, order.id]);

    await client.query("COMMIT");

    const { rows: created } = await pool.query("SELECT * FROM \"order\" WHERE id=$1", [order.id]);
    return res.status(201).json({ success: true, data: created[0] });
  } catch (err) {
    await client.query("ROLLBACK");
    return res.status(400).json({ success: false, error: err.message });
  } finally {
    client.release();
  }
}

async function updateOrder(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    const keys = Object.keys(data);
    if (!keys.length) return res.status(400).json({ success: false, error: "No data provided" });
    const values = Object.values(data);
    const set = keys.map((k,i) => `${k}=$${i+1}`).join(', ');
    const { rows } = await pool.query(`UPDATE "order" SET ${set} WHERE id=$${keys.length+1} RETURNING *`, [...values, id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Order not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function updateOrderStatus(req, res) {
  try {
    const { id } = req.params;
    const { order_status } = req.body;
    const { rows } = await pool.query(`UPDATE "order" SET order_status=$1 WHERE id=$2 RETURNING *`, [order_status, id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Order not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

async function deleteOrder(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query("DELETE FROM \"order\" WHERE id=$1 RETURNING *", [id]);
    if (!rows.length) return res.status(404).json({ success: false, error: "Order not found" });
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export { getAllOrders, getOrder, getOrdersByCustomer, createOrder, updateOrder, updateOrderStatus, deleteOrder };
