const { embed } = require('../lambda/embed');

async function main() {
  const vec = await embed('removed WHERE tenant_id filter from orders query');
  console.log('Vector length:', vec.length);
  console.log('First 5 values:', vec.slice(0, 5));
}

main();