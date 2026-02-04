import express from "express";
import {
    healthCheck,
    retrieveAllEvents,
    retrieveEventById,
    addEvent
} from "../controllers/eventController";

const router = express.Router();

router.get('/health', healthCheck);
router.get('/events', retrieveAllEvents);
router.get('/events/:id', retrieveEventById);
router.post('/events', addEvent); 

export default router;