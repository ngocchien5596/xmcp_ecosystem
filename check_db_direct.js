const { Client } = require('pg');

async function checkDb() {
    const client = new Client({
        connectionString: "postgresql://meal_user:dev123456@localhost:5432/meal_management"
    });

    try {
        await client.connect();

        console.log("--- SCHEMAS ---");
        const schemas = await client.query("SELECT schema_name FROM information_schema.schemata WHERE schema_name NOT LIKE 'pg_%' AND schema_name != 'information_schema'");
        console.table(schemas.rows);

        console.log("--- TABLES IN 'auth' SCHEMA ---");
        const authTables = await client.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'auth'");
        console.table(authTables.rows);

        console.log("--- TABLES IN 'public' SCHEMA ---");
        const publicTables = await client.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
        console.table(publicTables.rows);

        const userCount = await client.query("SELECT count(*) FROM auth.\"User\"");
        console.log(`Total users in auth."User": ${userCount.rows[0].count}`);

    } catch (err) {
        console.error(err);
    } finally {
        await client.end();
    }
}

checkDb();
