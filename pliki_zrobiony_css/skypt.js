function dodaj(){

    const obraz = document.getElementById("obraz").files[0];
    const plik_obraz = URL.createObjectURL(obraz);

    const ilosc = document.getElementById("kopie").value
    const wybrany = (document.querySelector('input[name="papier"]:checked'))

    const sekcja_prawa = document.getElementById("sekcja_prawa");

    if(wybrany){
        var paraCena = document.createElement("p");
        if(wybrany.value == "blyszczacy")
        {
            paraCena.innerText = "Cena: " + ilosc*1.5;
        }
        else
        {
            if(wybrany.value == "matowy")
            {
              paraCena.innerText = "Cena: " + ilosc*2
            }
        }
    }

    const paraIlosc = document.createElement("p");
    const img = document.createElement("img");

    paraIlosc.innerText = "Liczba kopii: " + ilosc;
    img.src = plik_obraz;

    sekcja_prawa.appendChild(img);
    sekcja_prawa.appendChild(paraIlosc);
    sekcja_prawa.appendChild(paraCena);
}