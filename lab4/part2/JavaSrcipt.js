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

// Made an array of image objects with src and alt properties

const images = [ 
    { src: "images/image1.jpg", alt: "Close-up of a Human Eye" },
    { src: "images/image2.jpg", alt: "Rock that Looks like a Wave" },
    { src: "images/image3.jpg", alt: "Purple and White Pansies" },
    { src: "images/image4.jpg", alt: "Section of Wall from a Pharaoh's Tomb" },
    { src: "images/image5.jpg", alt: "Large Moth on a Leaf" }
]

// Looping through the images array to create thumbnail images and append them to the thumbBar.

const baseURL ="images/";
