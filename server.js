import express from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';

const app = express();
const PORT = 8000;

app.use(express.static('public'));

let multerCounter = 0;

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function(req, file, cb) {
        cb(null,multerCounter+'_'+Date.now()+'_'+path.extname(file.originalname))
        multerCounter++;
    }
})

const upload = multer({ storage: storage });

app.post('/upload-file', upload.single('uploaded-file'), function(req, res) {
    console.log(req.file, req.body)
    res.send('File uploaded successfully!')
})



app.listen(PORT, '127.0.0.1', () => console.log('listening on', PORT));
