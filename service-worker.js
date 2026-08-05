// URLSearch v1.0.0
// Offline support


const CACHE_NAME = "urlsearch-v1";



const FILES_TO_CACHE = [

    "./",

    "./index.html",

    "./style.css",

    "./script.js",

    "./manifest.json",

    "./assets/logo.png"

];




// Install service worker

self.addEventListener(
    "install",
    event => {


        event.waitUntil(

            caches.open(CACHE_NAME)

            .then(cache => {

                return cache.addAll(
                    FILES_TO_CACHE
                );

            })

        );


    }

);





// Load cached files

self.addEventListener(
    "fetch",
    event => {


        event.respondWith(

            caches.match(
                event.request
            )

            .then(response => {


                return response ||

                fetch(event.request);


            })

        );


    }

);





// Update cache

self.addEventListener(
    "activate",
    event => {


        event.waitUntil(

            caches.keys()

            .then(keys => {


                return Promise.all(

                    keys.map(key => {


                        if(key !== CACHE_NAME){

                            return caches.delete(key);

                        }


                    })

                );


            })

        );


    }

);