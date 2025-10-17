
function requiredFieldsPresent(row) {
  const required = ['sku', 'name', 'brand', 'mrp', 'price'];
  return required.every(f => row[f] && String(row[f]).trim() !== '');
}


function parseIntOrNull(v) {
  if (v === undefined || v === null || v === '') return null;
  const n = Number(v);
  return isNaN(n) ? null : n;
}
 



export function validateRow(raw) {
  const row = {
    sku: (raw.sku || '').trim(),
    name: (raw.name || '').trim(),
    brand: (raw.brand || '').trim(),
    color: (raw.color || '').trim(),
    size: (raw.size || '').trim(),
    mrp: parseIntOrNull(raw.mrp),
    price: parseIntOrNull(raw.price),
    quantity: parseIntOrNull(raw.quantity) ?? 0,
  };

  const errors = [];

  if (!requiredFieldsPresent(row))
    errors.push('missing fiels (sku, name, brand, mrp, price)');
  if (row.mrp === null) errors.push('Invalid MRP');
  if (row.price === null) errors.push('Invalid Price');
  if (row.quantity < 0) errors.push('Quantity must be >= 0');
  if (row.price > row.mrp) errors.push('Price must be <= MRP');

  return { valid: errors.length === 0, row, errors };
}

