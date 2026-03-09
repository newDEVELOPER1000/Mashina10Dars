const brand = document.querySelector(".brand")
const model = document.querySelector(".model")
const year = document.querySelector(".year")
const color = document.querySelector(".color")
const image_url = document.querySelector(".image_url")
const getbtn = document.querySelector(".getcars")
const container = document.querySelector(".container")
const Ubrand = document.querySelector(".Ubrand")
const Umodel = document.querySelector(".Umodel")
const Uyear = document.querySelector(".Uyear")
const Ucolor = document.querySelector(".Ucolor")
const Uimage_url = document.querySelector(".Uimage_url")
const Ugetbtn = document.querySelector(".Ugetcars")
const params = new URLSearchParams(window.location.search)
const id = params.get("id")
fetch(`https://mashinabackend.onrender.com/cars`)
    .then(res => res.json())
    .then(data => {

        data.forEach(car => {

            const div = document.createElement("div")
            div.className = "box"

            div.innerHTML = `
        <h1>${car.brand}</h1>
        <p>${car.model}</p>
        <p>${car.year}</p>
        <p>${car.color}</p>
        <a href="./single.html">
        <img src="${car.image_url}" alt="hozircha yo'q">
        </a> 
        <button class="delete">delete</button>
        <button class="update"><a href="./update.html">update</a></button>
        
        `

            const deletBtn = div.querySelector(".delete")
            const updateBtn = div.querySelector(".update")
            updateBtn.addEventListener("click", () => {
                window.location.href = "./update.html"
            })

            deletBtn.addEventListener("click", () => {

                fetch(`https://mashinabackend.onrender.com/cars/${car.id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(() => {
                        div.remove()
                    })

            })

            container.appendChild(div)

        })

    })


getbtn.addEventListener("click", () => {

    let updata = {
        brand: brand.value,
        model: model.value,
        year: year.value,
        color: color.value,
        image_url: image_url.value
    }

    fetch(`https://mashinabackend.onrender.com/cars`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updata)
    })
        .then(res => res.json())
        .then(data => {
            console.log(data)
            location.reload()

        })

})

Ugetbtn.addEventListener("click", () => {

    let updata = {
        brand: Ubrand.value,
        model: Umodel.value,
        year: Uyear.value,
        color: Ucolor.value,
        image_url: Uimage_url.value
    }

    fetch(`https://mashinabackend.onrender.com/cars/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updata)
    })
    .then(res => res.json())
    .then(() => {
        window.location.href = "./index.html"
    })

})