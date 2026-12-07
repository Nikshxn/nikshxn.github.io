/*
Name: Nikshan Mesiyas David
File: Assignment_4_Image_Gallery
Date: Friday, December 04, 2026
Brief Discription: Assignment 4 - This is the JavaScript file for Assignment 4 Part 1. It contains the coding for fuctionality of the 
Image Gallery website.
*/

const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");

const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

// Looping through the 5 images as an array.

const images = [ 
    { src: "images/image1.jpg", alt: "Image 1" },
    { src: "images/image2.jpg", alt: "Image 2" },
    { src: "images/image3.jpg", alt: "Image 3" },
    { src: "images/image4.jpg", alt: "Image 4" },
    { src: "images/image5.jpg", alt: "Image 5" }
]
