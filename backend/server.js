require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

// Cliente de Supabase
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Middlewares
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

// GET /visitas -> todos los registros ordenados por created_at DESC
app.get('/visitas', async (req, res) => {
  const { data, error } = await supabase
    .from('visitas')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.json(data);
});

// POST /visitas -> insertar { nombre, motivo } con validación
app.post('/visitas', async (req, res) => {
  const { nombre, motivo } = req.body;

  if (!nombre || !nombre.trim() || !motivo || !motivo.trim()) {
    return res.status(400).json({ error: 'Los campos "nombre" y "motivo" son requeridos.' });
  }

  const { data, error } = await supabase
    .from('visitas')
    .insert([{ nombre: nombre.trim(), motivo: motivo.trim() }])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.status(201).json(data[0]);
});

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
