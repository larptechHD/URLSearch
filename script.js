// URLSearch v1.0.0
// Main functionality


const addButton = document.getElementById("add-button");

const popup = document.getElementById("popup");

const saveButton = document.getElementById("save-button");

const cancelButton = document.getElementById("cancel-button");

const bookmarksArea = document.getElementById("bookmarks");

const search = document.getElementById("search");

const nameInput = document.getElementById("bookmark-name");

const urlInput = document.getElementById("bookmark-url");



// Default bookmarks

let bookmarks = JSON.parse(
    localStorage.getItem("bookmarks")
) || [

    {
        name:"Google",
        url:"https://google.com"
    },

    {
        name:"YouTube",
        url:"https://youtube.com"
    },

    {
        name:"GitHub",
        url:"https://github.com"
    }

];



// Save bookmarks

function saveBookmarks(){

    localStorage.setItem(
        "bookmarks",
        JSON.stringify(bookmarks)
    );

}



// Get website icon

function getIcon(url){

    try {

        let domain =
        new URL(url).hostname;


        return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

    }

    catch {

        return "";

    }

}



// Display bookmarks

function displayBookmarks(){

    bookmarksArea.innerHTML="";


    let text =
    search.value.toLowerCase();



    bookmarks.forEach((bookmark,index)=>{


        if(

        !bookmark.name
        .toLowerCase()
        .includes(text)

        &&

        !bookmark.url
        .toLowerCase()
        .includes(text)

        ){

            return;

        }



        let card=document.createElement("div");

        card.className="card";


        card.innerHTML=`

        <img src="${getIcon(bookmark.url)}">


        <h2>
        ${bookmark.name}
        </h2>


        <p>
        ${bookmark.url}
        </p>


        <button onclick="openSite(${index})">
        Open
        </button>


        <button onclick="deleteBookmark(${index})">
        Delete
        </button>


        `;


        bookmarksArea.appendChild(card);


    });


}



// Open website

function openSite(index){

    window.open(
        bookmarks[index].url,
        "_blank"
    );

}



// Delete bookmark

function deleteBookmark(index){

    bookmarks.splice(index,1);

    saveBookmarks();

    displayBookmarks();

}



// Open popup

addButton.onclick=function(){

    popup.classList.remove("hidden");

};



// Close popup

cancelButton.onclick=function(){

    popup.classList.add("hidden");

};



// Add bookmark

saveButton.onclick=function(){


    let name =
    nameInput.value.trim();


    let url =
    urlInput.value.trim();



    if(!name || !url){

        alert("Please fill everything in!");

        return;

    }



    if(!url.startsWith("http")){

        url="https://"+url;

    }



    bookmarks.push({

        name:name,

        url:url

    });



    saveBookmarks();


    displayBookmarks();



    // mobile vibration

    if(navigator.vibrate){

        navigator.vibrate(100);

    }



    nameInput.value="";

    urlInput.value="";


    popup.classList.add("hidden");


};



// Search

search.oninput=function(){

    displayBookmarks();

};



// Start app

displayBookmarks();