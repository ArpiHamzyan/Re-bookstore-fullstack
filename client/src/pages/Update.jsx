import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Update = () => {
  const [book, setBook] = useState({
    title: "",
    desc: "",
    price: null,
    cover: "",
  })

  const [file, setFile] = useState(null)

  const navigate = useNavigate()
  const location = useLocation()

  const bookId = location.pathname.split("/")[2]

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get("http://localhost:8800/books")
        const currentBook = res.data.find(b => b.id === parseInt(bookId))
        if (currentBook) {
          setBook({
            title: currentBook.title,
            desc: currentBook.desc,
            price: currentBook.price
          })
        }
      } catch (err) {
        console.log("Error fetching book details:", err)
      }
    }
    fetchBook()
  }, [bookId])

  const handleChange = (e) => {
    setBook(prev => ({...prev,[e.target.name]: e.target.value}))
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }
  
  const handleClick = async (e) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append("title", book.title)
    formData.append("desc", book.desc)
    formData.append("price", book.price)

    if (file) {
        formData.append("cover", file)
    }

    try{
      await axios.put("http://localhost:8800/books/" + bookId, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      })
      navigate("/")
    }catch(err){
      console.log(err);
    }
  }
  

  return (
    <div className='shop-container'>
      <div className='form'>
        <h1>Update The Book</h1>
        <input type="text" placeholder='title' value={book.title} onChange={handleChange} name="title" />
        <input type="text" placeholder='desc' value={book.desc} onChange={handleChange} name="desc" />
        <input type="number" placeholder='price' value={book.price || ""} onChange={handleChange} name="price" />
        <input type="file" onChange={handleFileChange} name="cover" />
        <button className='formButton' onClick={handleClick}>Update</button>
      </div>
    </div>
  )
}

export default Update