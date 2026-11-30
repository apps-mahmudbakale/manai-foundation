import { app } from './api';

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Manai Foundation Neon API running on http://localhost:${PORT}`);
});
