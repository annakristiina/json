function kerro(obj) {

    console.log("Rajapinnan vastaus:", obj);

    let tiedot = "";

    // Tarkistetaan löytyikö tapahtumia
    if (!obj.data || obj.data.length === 0) {

        document.getElementById("tapahtumat").innerHTML =
            "<p>Malmitalosta ei löytynyt tulevia tapahtumia.</p>";

        return;
    }

    // Käydään tapahtumat läpi
    for (let i = 0; i < obj.data.length; i++) {

        let tapahtuma = obj.data[i];

        // Tapahtuman nimi
        let nimi = tapahtuma.name.fi;

        // Tapahtuman kuvaus
        let kuvaus = "";

        if (tapahtuma.short_description &&
            tapahtuma.short_description.fi) {

            kuvaus = tapahtuma.short_description.fi;
        }

        // Tapahtuman alkamisaika
        let paiva = new Date(tapahtuma.start_time);

        let aika = paiva.toLocaleString("fi-FI");

        // Tulostetaan tapahtuma
        tiedot += "<div class='tapahtuma'>";

        tiedot += "<h2>" + nimi + "</h2>";

        tiedot += "<p>" + kuvaus + "</p>";

        tiedot += "<p>Malmitalo, Malmimäki</p>";

        tiedot += "<p>" + aika + "</p>";

        tiedot += "</div>";

    }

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