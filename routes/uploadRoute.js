import express from 'express';
import multer from 'multer';
import os from 'os';
import { uploadCSV } from '../controllers/uploadController.js';

const router = express.Router();
const upload = multer({ dest: os.tmpdir() });

router.post('/', upload.single('file'), uploadCSV);

export default router