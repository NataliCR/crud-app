const express = require('express');
const router = express.Router();
const db = require('../database');

// GET /api/productos — Obtener todos
router.get('/', (req, res) => {
  try {
    const productos = db.prepare(
      'SELECT * FROM productos ORDER BY id DESC'
    ).all();
    res.json(productos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

// GET /api/productos/:id — Obtener uno
router.get('/:id', (req, res) => {
  try {
    const producto = db.prepare(
      'SELECT * FROM productos WHERE id = ?'
    ).get(req.params.id);

    if (!producto) {
      return res.status(404).json({ error: 'No encontrado' });
    }

    res.json(producto);
  } catch (err) {
    res.status(500).json({ error: 'Error al buscar producto' });
  }
});

// POST /api/productos — Crear
router.post('/', (req, res) => {
  const { nombre, precio, categoria, stock } = req.body;

  if (!nombre || !precio || !categoria) {
    return res.status(400).json({ error: 'Campos obligatorios faltantes' });
  }

  try {
    const result = db.prepare(
      'INSERT INTO productos (nombre, precio, categoria, stock) VALUES (?, ?, ?, ?)'
    ).run(nombre, precio, categoria, stock || 0);

    const nuevo = db.prepare(
      'SELECT * FROM productos WHERE id = ?'
    ).get(result.lastInsertRowid);

    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear producto' });
  }
});

// PUT /api/productos/:id — Actualizar
router.put('/:id', (req, res) => {
  const { nombre, precio, categoria, stock } = req.body;

  try {
    const existe = db.prepare(
      'SELECT id FROM productos WHERE id = ?'
    ).get(req.params.id);

    if (!existe) {
      return res.status(404).json({ error: 'No encontrado' });
    }

    db.prepare(
      'UPDATE productos SET nombre=?, precio=?, categoria=?, stock=? WHERE id=?'
    ).run(nombre, precio, categoria, stock, req.params.id);

    const actualizado = db.prepare(
      'SELECT * FROM productos WHERE id = ?'
    ).get(req.params.id);

    res.json(actualizado);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar' });
  }
});

// DELETE /api/productos/:id — Eliminar
router.delete('/:id', (req, res) => {
  try {
    const result = db.prepare(
      'DELETE FROM productos WHERE id = ?'
    ).run(req.params.id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'No encontrado' });
    }

    res.json({ message: 'Eliminado correctamente', id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar' });
  }
});

module.exports = router;