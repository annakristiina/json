async function haeJunat() {

    const url = "https://rata.digitraffic.fi/api/v1/live-trains/station/HKI?departing_trains=100&include_nonstopping=false";

    const tulostus = document.getElementById("junat");

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Junatietojen hakeminen epäonnistui.");
        }

        const data = await response.json();

        tulostus.innerHTML = "";

        // Käydään kaikki junat läpi
        for (let i = 0; i < data.length; i++) {

            let lahto = "";
            let saapuminen = "";

            // Käydään junan aikataulutiedot läpi
            for (let j = 0; j < data[i].timeTableRows.length; j++) {

                // Etsitään Helsingin lähtöaika
                if (
                    data[i].timeTableRows[j].stationShortCode == "HKI" &&
                    data[i].timeTableRows[j].type == "DEPARTURE"
                ) {
                    lahto = data[i].timeTableRows[j].scheduledTime;
                }

                // Etsitään Keravan saapumisaika
                if (
                    data[i].timeTableRows[j].stationShortCode == "KE" &&
                    data[i].timeTableRows[j].type == "ARRIVAL"
                ) {
                    saapuminen = data[i].timeTableRows[j].scheduledTime;
                }
            }

            // Tulostetaan vain junat, joilla on sekä lähtö että saapuminen
            if (lahto != "" && saapuminen != "") {

                // Muutetaan päivämäärä ja kellonaika luettavaan muotoon
                let pvm1 = lahto;
                let aika1 = pvm1.substr(0, 10) + " kello: " + pvm1.substr(11, 5);

                let pvm2 = saapuminen;
                let aika2 = pvm2.substr(0, 10) + " kello: " + pvm2.substr(11, 5);

                tulostus.innerHTML += `
                    <div class="juna">
                        <h3>Juna nro ${data[i].trainNumber}</h3>

                        <p>Junan tyyppi: ${data[i].trainType}</p>

                        <p>
                            Lähtee Helsingistä ${aika1}.
                            Saapuu Keravalle ${aika2}
                        </p>
                    </div>
                `;
            }
        }

        if (tulostus.innerHTML == "") {
            tulostus.innerHTML = "<p>Keravalle kulkevia junia ei löytynyt.</p>";
        }

    } catch (error) {
        console.error("Virhe junatietojen hakemisessa:", error);
        tulostus.innerHTML = "<p>Junatietojen hakeminen epäonnistui.</p>";
    }
}

haeJunat();