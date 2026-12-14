function kerro(data) {
    let tiedot = "";

    // Tarkistetaan löytyykö tapahtumia
    if (data.results.length === 0) {

        document.getElementById("tapahtumat").innerHTML = "<p>Malmitalosta ei löytynyt tulevia tapahtumia.</p>";

        return;
    }

    // Käydään tapahtumat läpi
    for (let i = 0; i < data.results.length; i++) {

        let tapahtuma = data.results[i];

        // Haetaan tapahtuman nimi ja kuvaus
        let nimi = tapahtuma.name.fi;
        let kuvaus = "";

        if (tapahtuma.short_description && tapahtuma.short_description.fi) {
            kuvaus = tapahtuma.short_description.fi;
        }

        // Haetaan tapahtumapaikka
        let paikka = "Malmitalo";

        if (tapahtuma.location && tapahtuma.location.name && tapahtuma.location.name.fi) {
            paikka = tapahtuma.location.name.fi;
        }

        // Muotoillaan tapahtuman päivämäärä
        let paiva = new Date(tapahtuma.start_time);
        let aika = paiva.toLocaleString("fi-FI");

        // Tulostetaan tapahtuman tiedot
        tiedot += "<div class='tapahtuma'>";
        tiedot += "<h2>" + nimi + "</h2>";
        tiedot += "<p>" + kuvaus + "</p>";
        tiedot += "<p>" + paikka + "</p>";
        tiedot += "<p>" + aika + "</p>";
        tiedot += "</div>";
    }

    // Tulostetaan tapahtumat sivulle
    document.getElementById("tapahtumat").innerHTML = tiedot;
}

// Virhetilanteen käsittely
function naytaVirhe(error) {
    console.error(error);

    document.getElementById(tapahtumat).innerHTML = "<p>Tapahtumia ei voitu ladata.</p>";
}

// Haetaan Malmitalon tapahtumat
fetch("https://api.hel.fi/linkedevents/v1/event/?location=tprek:8740&start=today&format=json")

    .then(function(response) {
        if (!response.ok) {
            throw new Error("Tapahtumien haku epäonnistui: " + response.status);
        }

        return response.json();
    })

    .then(kerro)

    .catch(naytaVirhe);