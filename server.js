require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

app.get('/', (req, res) => res.send('Mech App Backend Running'));

app.get('/mechanics', async (req, res) => {
  const { data, error } = await supabase.from('mechanics').select('*');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

const PORT = process.env.PORT || 3000;
app.post('/mechanics', async (req, res) => {
  const { data, error } = await supabase.from('mechanics').insert([req.body]).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});
app.listen(PORT, () => console.log('Server running on ' + PORT));
