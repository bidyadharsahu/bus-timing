const { Client } = require('pg');

const connectionString = 'postgresql://postgres:Bidyadhar1!@db.paiodbzvqoziozplecha.supabase.co:5432/postgres';

async function seed() {
    const client = new Client({
        connectionString,
    });
    
    try {
        await client.connect();
        console.log("Connected to Supabase Postgres.");

        // Drop tables if they exist to start fresh
        await client.query(`DROP TABLE IF EXISTS routes, buses, contributions CASCADE;`);

        // Create Buses table
        await client.query(`
            CREATE TABLE buses (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                type VARCHAR(50) NOT NULL,
                description VARCHAR(255)
            );
        `);
        console.log("Created buses table.");

        // Create Routes table
        await client.query(`
            CREATE TABLE routes (
                id SERIAL PRIMARY KEY,
                bus_id INTEGER REFERENCES buses(id),
                from_location VARCHAR(255) NOT NULL,
                to_location VARCHAR(255) NOT NULL,
                departure_time VARCHAR(10),
                arrival_time VARCHAR(10),
                duration VARCHAR(20),
                from_point VARCHAR(255),
                to_point VARCHAR(255),
                price INTEGER,
                source_prices JSONB
            );
        `);
        console.log("Created routes table.");

        // Create Contributions table
        await client.query(`
            CREATE TABLE contributions (
                id SERIAL PRIMARY KEY,
                provider VARCHAR(255),
                from_loc VARCHAR(255),
                to_loc VARCHAR(255),
                departure VARCHAR(10),
                arrival VARCHAR(10),
                price INTEGER,
                status VARCHAR(50) DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log("Created contributions table.");

        // Insert Seed Data
        await client.query(`
            INSERT INTO buses (name, type, description) VALUES
            ('OSRTC Express', 'Govt', 'Non-AC Seater (2+2)'),
            ('Jai Jagannath Travels', 'Private', 'AC Sleeper (2+1)'),
            ('Dolphin Tours', 'Private', 'Volvo AC Sleeper'),
            ('OSRTC Rajdhani', 'Govt', 'AC Seater');
        `);

        await client.query(`
            INSERT INTO routes (bus_id, from_location, to_location, departure_time, arrival_time, duration, from_point, to_point, price, source_prices) VALUES
            (1, 'Deogarh', 'Sambalpur', '06:30', '08:45', '2h 15m', 'Deogarh Bus Stand', 'Ainthapali, Sambalpur', 120, '{"OSRTC": 120, "RedBus": 140, "MakeMyTrip": 150}'),
            (2, 'Deogarh', 'Sambalpur', '09:00', '11:00', '2h 00m', 'Deogarh By-pass', 'Ainthapali, Sambalpur', 250, '{"OdBus": 250, "RedBus": 280, "Direct": 260}'),
            (3, 'Deogarh', 'Bhubaneswar', '21:30', '05:30', '8h 00m', 'Deogarh Bus Stand', 'Baramunda Bus Terminus', 650, '{"RedBus": 650, "AbhiBus": 670}'),
            (4, 'Deogarh', 'Bhubaneswar', '04:45', '11:45', '7h 00m', 'Deogarh By-pass', 'Baramunda Bus Terminus', 470, '{"OSRTC": 470, "MakeMyTrip": 490}');
        `);
        
        console.log("Seed data inserted successfully.");
    } catch (err) {
        console.error("Error executing seed:", err);
    } finally {
        await client.end();
    }
}

seed();
