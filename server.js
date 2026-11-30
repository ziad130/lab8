const express = require('express');

const app = express();
const posts = [];
let nextId = 1;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ name: 'Lab 8 Mini-Twitter API', posts: '/posts' });
});

app.get('/posts', (req, res) => {
  res.json(posts);
});

app.post('/posts', (req, res) => {
  const fields = readPost(req.body);
  if (!fields) return invalidPost(res);

  const post = { id: nextId++, ...fields };
  posts.push(post);
  res.location(`/posts/${post.id}`).status(201).json(post);
});

app.param('id', (req, res, next, value) => {
  const index = /^[1-9]\d*$/.test(value)
    ? posts.findIndex((post) => post.id === Number(value))
    : -1;
  if (index === -1) return res.status(404).json({ error: 'Post not found' });
  req.postIndex = index;
  next();
});

app.get('/posts/:id', (req, res) => {
  res.json(posts[req.postIndex]);
});

app.put('/posts/:id', (req, res) => {
  const fields = readPost(req.body);
  if (!fields) return invalidPost(res);

  const post = posts[req.postIndex];
  Object.assign(post, fields);
  res.json(post);
});

app.delete('/posts/:id', (req, res) => {
  posts.splice(req.postIndex, 1);
  res.status(204).end();
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

function readPost(body) {
  const { title, content } = body ?? {};
  if (typeof title !== 'string' || typeof content !== 'string') return null;
  if (!title.trim() || !content.trim()) return null;
  return { title: title.trim(), content: content.trim() };
}

function invalidPost(res) {
  return res.status(400).json({ error: 'Title and content must be non-empty strings' });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, '127.0.0.1', () => {
    console.log(`Lab 8 API listening on http://127.0.0.1:${port}`);
  });
}

module.exports = app;
