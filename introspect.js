async function run() {
  try {
    const res = await fetch('https://portfolio.buentipo.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `
          {
            portafolio: __type(name: "Portafolio") {
              name
              fields {
                name
                type {
                  name
                  kind
                }
              }
            }
            acfGroup: __type(name: "NewCamposPortafolio") {
              name
              fields {
                name
                type {
                  name
                  kind
                }
              }
            }
          }
        `
      })
    });
    const json = await res.json();
    const fs = require('fs');
    fs.writeFileSync('schema.json', JSON.stringify(json, null, 2));
    console.log('Schema saved to schema.json');
  } catch (e) {
    console.error(e);
  }
}

run();
