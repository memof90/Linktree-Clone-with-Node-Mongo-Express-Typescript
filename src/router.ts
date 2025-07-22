import {Router} from 'express';

const router = Router();

// Auth and register 
router.post("/auth/register", (req, res) => {
  res.send("Since Register");
});

export default router;