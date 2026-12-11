import express from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import {spawn} from 'node:child_process';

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
    const md = spawn('markitdown', [req.file.path]);
    console.log('File uploaded successfully!')

    let markdown='';
    md.stdout.on('data', (data) => {
        console.log(`stdout: ${data}`);
        markdown+=data
    })

    md.stderr.on('data', (data) => {
        console.error(`stderr: ${data}`);
        res.status(500)
        res.send(`Error processing file. ${data}`);
    })

    md.on('close', (code) => {
        if(code !== 0) {
            res.status(500)
            res.send(`Error processing file. Exit code: ${code}`);
            console.log(`child process exited with code ${code}`);
        }else {
            res.status(200)
            res.send(markdown);
        }
    })
})



app.listen(PORT, '127.0.0.1', () => console.log('listening on', PORT));
