const fetch = require('node-fetch');

// Test candidates for the root query field
const CANDIDATES = ['portafolios', 'proyectos', 'projects', 'portfolio', 'portfolios'];

async function run() {
    for (const field of CANDIDATES) {
        console.log(`Testing root field: ${field}...`);
        try {
            const res = await fetch('https://portfolio.buentipo.com/graphql', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    query: `
              {
                ${field} {
                  nodes {
                    title
                  }
                }
              }
            `
                })
            });
            const json = await res.json();
            if (json.data && json.data[field]) {
                console.log(`SUCCESS! Found root field: ${field}`);
                console.log(JSON.stringify(json.data[field].nodes[0] || 'No nodes but field exists', null, 2));
                return; // Stop after finding one
            } else {
                console.log(`Failed: ${field} - ${json.errors?.[0]?.message || 'Unknown error'}`);
            }
        } catch (e) {
            console.error(e);
        }
    }
}

run();
