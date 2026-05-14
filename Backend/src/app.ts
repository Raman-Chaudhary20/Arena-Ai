import express from 'express';
import runGraph from './ai/graph.ai.js';
import cors from 'cors';

const app = express();

app.use(cors({
  origin: ["http://localhost:5173"],
  credentials: true
}));
app.use(express.json());

app.post("/responses", async (req, res) => {
  const problem = req.body.problem
  if(!problem){
    return res.json({error: "Please provide a problem"});
  }
  const result = await runGraph(problem);
  res.json(result);
});

export default app;