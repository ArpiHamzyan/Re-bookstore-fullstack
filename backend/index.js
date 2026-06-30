import express from "express"
import mysql from "mysql"
import cors from 'cors'
import multer from 'multer'
import path from 'path'

const app = express()

const db = mysql.createConnection({
  host: "127.0.0.1",
  port:"3307",
  user: "root",
  password: "",
  database: "Re_first_project"
});

app.use(express.json())
app.use(cors())

app.use("/uploads", express.static("uploads"))

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/") 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  }
})

const upload = multer({ storage: storage })

app.get("/",(req,res) => {
    res.json("hello this is the backend!")
})

app.get("/books", (req,res)=>{
    const q = "SELECT * FROM books"
    db.query(q,(err,data) => {
        if(err)return res.json(err)
        return res.json(data)
    })
})

app.post("/books", upload.single("cover"),(req,res) => {
    const q = "INSERT INTO books(`title`,`desc`,`price`,`cover`) VALUES (?)"
    const coverImage = req.file ? req.file.filename : ""

    const values = [
        req.body.title,
        req.body.desc,
        req.body.price,
        coverImage
    ]

    db.query(q,[values], (err,data) => {
        if(err)return res.json(err)
        return res.json("Book has been created successfully!")
    })
})

app.delete("/books/:id", (req,res) => {
    const bookId = req.params.id;
    const q  = "DELETE FROM books WHERE id = ?"

    db.query(q, [bookId], (err,data) => {
        if(err)return res.json(err)
        return res.json("Book has been deleted successfully!")
    })
})

app.put("/books/:id", upload.single("cover"), (req,res) => {
    const bookId = req.params.id;
    let q  = "UPDATE books SET `title` = ?, `desc` = ?, `price` = ?"

    const values = [
        req.body.title,
        req.body.desc,
        req.body.price,
    ]

    if (req.file) {
        q += ", `cover` = ?"
        values.push(req.file.filename)
    }

    q += " WHERE id = ?"
    values.push(bookId)

    db.query(q, values, (err,data) => {
        if(err)return res.json(err)
        return res.json("Book has been updated successfully!")
    })
})

app.listen(8800, ()=>{
    console.log("Connected to backend!");
})