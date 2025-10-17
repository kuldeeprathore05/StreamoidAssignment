import csv  from 'csv-parser';
import fs from "fs"; 
import { validateRow } from '../utils/validators.js'; 
import { Product } from '../models/index.js'; 

export const uploadCSV = async (req, res, next) => {
  if (!req.file) return res.status(400).json({ error: 'csv file missing' });

  const filePath = req.file.path;
  const failed = [];
  let stored = 0;
  const rows = [];

  try {
    await new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv({ skipLinesWithEmptyValues: true, trim: true }))
        .on('data', (data) => rows.push(data))
        .on('end', resolve)
        .on('error', reject);
    });


    for (const raw of rows) {
      const { valid, row, errors } = validateRow(raw);
      if (!valid) {
        failed.push({ sku: raw.sku || '(missing)', errors });
        continue;
      }

      try {
        const [product, created] = await Product.findOrCreate({
          where: { sku: row.sku },
          defaults: row,
        });
        if (!created) await product.update(row);
        stored++;
      } catch (err) {
        failed.push({ sku: row.sku, errors: [err.message] });
      }
    }

    res.json({ stored, failed });
  } 
  catch (err) {
    next(err);
  }  
  finally {
    fs.unlink(filePath, () => {});  
  }
};
