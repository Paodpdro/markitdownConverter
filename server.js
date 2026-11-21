import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 8000;

app.use(express.static('public'));
app.listen(PORT)