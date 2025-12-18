const fs = require('fs')
const path = require('path')
const products = require('../data/products.json')

const root = path.join(__dirname, '..')
let ok = true
for (const product of products) {
  const filePath = path.join(root, 'public', product.image.replace(/^\//, ''))
  if (!fs.existsSync(filePath)) {
    console.error(`Missing asset: ${product.image} for ${product.name}`)
    ok = false
  }
}
if (ok) {
  console.log('All product assets are present.')
  process.exit(0)
} else {
  process.exit(1)
}
