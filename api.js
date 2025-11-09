const URL="https:jsonplaceholder.typicode.com/posts"
const factspara=document.querySelector("#facts")

const btn=document.querySelector("#btn")



// const getfact=async()=>{
//     console.log("gating data....")
//     let response= await fetch(URL);
//     console.log(response) // json formate

//     let data= await response.json();
//     factspara.innerText = `User ID: ${data[1].userId}, Title: ${data[1].title}`;
    

// }

// getfact()
function getfacts() {
    console.log("getting data....");
    fetch(URL)
        .then((response) => response.json())  // convert response → JSON
        .then((data) => {
            console.log(data); // check full data in console
            factspara.innerText = `User ID: ${data[1].userId}, Title: ${data[1].title}`;
        })
        .catch((err) => {
            console.error("Error fetching data:", err);
        });
}

getfacts();
btn.addEventListener("click", getfacts); // also run on button click