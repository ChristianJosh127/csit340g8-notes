
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import process from 'node:process';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/notes', async function (req, res) {
  const { data, error } = await supabase
    .from('notes')
    .select()
    .order('id');

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

app.post('/notes', async function (req, res) {
  const { title, body } = req.body;

  const { data, error } = await supabase
    .from('notes')
    .insert({ title: title, body: body })
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json(data);
});

app.delete('/notes/:id', async function (req, res) {
  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', req.params.id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(204).end();
});

app.listen(PORT, function () {
  console.log(`Server running on http://localhost:${PORT}`);
});

