/*
Name: Nikshan Mesiyas David
File: Assignment_4_Image_Gallery
Date: Friday, December 04, 2026
Brief Discription: Assignment 4 - This is the JavaScript file for Assignment 4 Part 2. It contains the coding for fuctionality of the 
Image Gallery website.
*/

const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");

const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

// Made an array of image objects with src and alt properties

const images = [ 
    { filename: "pic1.jpg", alt: "Close-up of a Human Eye" },
    { filename: "pic2.jpg", alt: "Rock that Looks like a Wave" },
    { filename: "pic3.jpg", alt: "Purple and White Pansies" },
    { filename: "pic4.jpg", alt: "Section of Wall from a Pharaoh's Tomb" },
    { filename: "pic5.jpg", alt: "Large Moth on a Leaf" }
]

// Looping through the images array to create thumbnail images and append them to the thumbBar.
const baseURL ="images/";

// Code to loop through the images array.
for (const image of images) {
    const newImage = document.createElement("img");
   newImage.src = baseURL + image.filename;
    newImage.alt = image.alt; 
    newImage.tabIndex = 0;

// Make the thumbnail of the images.
thumbBar.appendChild(newImage);

// Add event listener to the thumbnail images to change the displayed image when clicked.
newImage.addEventListener("click", updateDisplayedImage);
newImage.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        updateDisplayedImage(e);
    }
});
}

// Function to update the displayed image when a thumbnail is clicked.
function updateDisplayedImage(e) {
    displayedImage.src = e.target.src;
    displayedImage.alt = e.target.alt;
}

//Function to change from dark to light mode and vis versa. 
btn.addEventListener("click", () => {
    if (btn.getAttribute("class") === "dark") {
        btn.textContent = "Light Mode";
overlay.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
        btn.setAttribute("class", "light");
    } else {
        btn.textContent = "Dark Mode";
        overlay.style.backgroundColor = "rgba(0, 0, 0, 0)";
        btn.setAttribute("class", "dark");
    }});

    
