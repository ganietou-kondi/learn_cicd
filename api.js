import express from "express";

const server = express();

const PORT = 3000 ;



server.get('/', (req, res)=>{
    res.end('test ci');
});

server.listen(PORT, ()=>{
    console.log(`Server started on http://127.0.0.1:${PORT}`)
})
