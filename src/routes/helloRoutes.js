import express from "express";

import {
    hello,
    bye,
    hi
} from "../controllers/helloController.js";

const router = express.Router();

router.get("/hello", hello);
router.get("/bye", bye);
router.get("/hi", hi);

export default router;