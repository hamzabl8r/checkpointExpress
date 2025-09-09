const express = require('express')
const app = express()
require('dotenv').config()
const path = require('path')

const port = process.env.port || 5000 // زيد port احتياطي كان .env ما خدمش

app.set('view engine', 'ejs')

// --- التصليح ---

// 1. خلي الـ Routes الخاصة هي اللولة
// 2. استعمل المسارات الصحيحة (مطابقة للـ HTML)

// Route متاع Services (بدّل '/s' بـ '/services')
app.get('/services' , (req , res) =>{
    res.render('services')
})

// Route متاع Contact (بدّل '/c' بـ '/contact')
app.get('/contact' , (req , res) =>{
    res.render('contact')
})

// 3. الـ Route متاع الـ Homepage خليه هو الآخر
// 4. استعمل app.get('/') باش يشد كان الـ Homepage (مش app.use)
app.get('/' , (req , res) =>{
    const date = new Date()
    const hours = date.getHours()
    // (نفترضو 9 صباحاً للـ 5 العشية)
    hours >= 9 && hours < 17 ? res.render('Home') : res.render('Closed')
})


app.listen(port , () => console.log(`server is running on port ${port}`)) // (طريقة أصح لكتابة الـ callback)