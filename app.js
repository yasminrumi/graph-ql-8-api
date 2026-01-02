# app.js ফাইল তৈরি করুন
echo "import { server } from './apidefs.js';
import express from 'express';
import cors from 'cors';
import { expressMiddleware } from '@apollo/server/express4';
import { verifyToken } from './middleware/verifytoken.js';

const app = express();
const PORT = 4000;

async function startServer() {
  await server.start();
  
  app.use(cors());
  app.use(express.json());
  
  app.use('/graphql', expressMiddleware(server, {
    context: async ({ req }) => {
      const token = req.headers.authorization;
      const user = verifyToken(token);
      return { user };
    },
  }));

  app.listen(PORT, () => {
    console.log(\`🚀 Server ready at http://localhost:\${PORT}/graphql\`);
  });
}

startServer().catch(console.error);" > app.js