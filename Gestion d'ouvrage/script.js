const myRequest = new Request("books 1.json")
const tableauAuteur = []
const tableauCategorie = []
fetch(myRequest)
    .then((response) => response.json())
    .then((jsondata) => {

        jsondata.forEach(element => {
            element.authors.forEach(element => {
                tableauAuteur.push(element);
                tableauAuteur.sort();
            })
        })

        const uniqueAuteur = [];

        for (auteur of tableauAuteur) {

            if (!uniqueAuteur.includes(auteur) && uniqueAuteur !== "") {
                uniqueAuteur.push(auteur);

            }
        }

        const select = document.getElementById("menuAuteur")
        uniqueAuteur.forEach(auteurs => {
            const option = document.createElement("option");
            select.appendChild(option);
            option.textContent = auteurs;
        });


        jsondata.forEach(elements => {
            elements.categories.forEach(elements => {
                tableauCategorie.push(elements);
                tableauCategorie.sort();
            })
        })

        const uniqueCategorie = [];

        for (category of tableauCategorie) {

            if (!uniqueCategorie.includes(category) && uniqueCategorie !== "") {
                uniqueCategorie.push(category);


            }
        }

        const selected = document.getElementById("menuCategory")
        uniqueCategorie.forEach(categorys => {
            const option = document.createElement("option");
            selected.appendChild(option);
            option.textContent = categorys;
        });

        jsondata.forEach(elements => {
            const table = document.getElementById("tab")
            const tbody = document.getElementById("jaquette")
            const article = document.createElement("article");
            const image = document.createElement("img");
            const isbn = document.createElement("p");
            const date = document.createElement("p");
            const nbPage = document.createElement("p");
            const description = document.createElement("p");

            //   let myDate = new Intl.DateTimeFormat("fr-FR", {hour12: false, weekday: "long", year:"numeric", month:"long", weekday:"long", day:"numeric", hour: "2-digit", minute: "2-digit", second:"2-digit"});









            if (elements.thumbnailUrl){
             image.src = elements.thumbnailUrl;

            }else{ image.src ="https://p1.storage.canalblog.com/14/48/1145642/91330992_o.png"
            }

            isbn.textContent = elements.isbn;

            nbPage.textContent = elements.pageCount;
            description.textContent = elements.shortDescription;

            tbody.appendChild(article);
            article.appendChild(image);
            article.appendChild(isbn);
            if (elements.publishedDate ) {  let myDate = new Date((elements.publishedDate.dt_txt));
                let dateLocal = myDate.toLocaleDateString("fr");
                date.textContent = dateLocal;
                article.appendChild(date);
            } else {
              
            }


            article.appendChild(nbPage);
            article.appendChild(description);

            article.classList.add("card");
            table.classList.add("col-12")

            tbody.classList.add("row");
            article.classList.add("col-4");




        })

    });






