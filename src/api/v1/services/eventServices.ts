interface Event {
    id: number;
    name: string;
    date: string;
    capacity: number;
    registrationCount: number;
}

const events: Event[] = [
    {
        id: 1,
        name: "Tech Conference 2025",
        date: "2025-03-15T09:00:00.000Z",
        capacity: 200,
        registrationCount: 185
    },
    {
        id: 2,
        name: "Startup Pitch Night",
        date: "2025-02-20T18:00:00.000Z",
        capacity: 50,
        registrationCount: 12
    },
    {
        id: 3,
        name: "Web Dev Workshop",
        date: "2025-02-10T10:00:00.000Z",
        capacity: 30,
        registrationCount: 30
    }
];

// get all events
export const getAllEvents = (): Event[] => {
    return events;
}

// get events by id if found.
export const getEventById = (id: number): Event | undefined => {
    return events.find(event => event.id === id);
}

// create new event
export const createEvent = (eventData: { name: string, date: string, capacity: number}) => {

    const newEvent = {
        id: events.length +  1,
        name: eventData.name,
        date: eventData.date,
        capacity: eventData.capacity,
        registrationCount: 0
    };

    events.push(newEvent);
    return newEvent;
}

