import { Request, Response } from "express";

import { getAllEvents, getEventById, createEvent } from "../services/eventServices";
 
// Health Check
export const healthCheck = (req: Request, res: Response) => {
    res.json({
        status: "Ok",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    });
};

export const retrieveAllEvents = (req: Request, res: Response) => {
    const events = getAllEvents();
    res.json({
        events
    })

};

export const retrieveEventById = (req: Request, res: Response) => {
    const idString = req.params.id as string;
    const id = parseInt(idString);
    const event = getEventById(id);

    if(!event) {
        res.status(404).json
    } else {
        res.json({event});
    }
};

export const addEvent = (req: Request, res: Response) => {
    const {name, date, capacity} = req.body;

    if (!name || !date || !capacity) {
        res.status(400).json({ 
            message: "Missing required fields: name, date, capacity" 
        });
        return;
    }
    
    const newEvent = createEvent({ name, date, capacity });
    res.status(201).json({ 
        message: "Event created", 
        data: newEvent 
    });
};