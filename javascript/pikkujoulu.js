        function kerro(obj) {
            let tiedot = "";

            // Sivun otsikko //
            tiedot += "<h1>" + obj.otsikko + "</h1><br>";

            // Pikkujoulujen teema //
            tiedot += "<h2>Juhlien teema:</h2>";
            tiedot += "<p>" + obj.teema + "</p>";

            // Päivä ja alkamisaika //
            tiedot += "<h2>Ajankohta</h2>";
            tiedot += "<p>" + obj.ajankohta.paiva + "</p>";
            tiedot += "<p>Aika: " + obj.ajankohta.aika + "</p>";

            // Paikka //
            tiedot += "<h2>Juhlapaikka</h2>";
            tiedot += "<p>" + obj.tila.nimi + "</p>";
            tiedot += "<p>" + obj.tila.osoite + "</p>";

            // Osallistujien lukumäärä //
            tiedot += "<h2>Osallistujat</h2>";
            tiedot += "<p>Osallistujia yhteensä: " + obj.osallistujat.lukumaara + "</p>";
            
            // Osallistujien nimet ja tiedot //
            tiedot += '<ul class="osallistujat">';

            for (let i = 0; i < obj. osallistujat.nimet.length; i++) {
                tiedot += "<li>";
                tiedot += obj.osallistujat.nimet[i].etunimi + " ";
                tiedot += obj.osallistujat.nimet[i].sukunimi;
                tiedot += " - " + obj.osallistujat.nimet[i].erikoisruokavalio;
                tiedot += "</li>";
            }

            tiedot += "</ul>";

            // Tulostetaan tiedot sivulle //
            document.getElementById("pikkujoulu-sisalto").innerHTML = tiedot;
        }

        // Virhetilanteen käsittely //
        function naytaVirhe(error) {
            console.error(error);

            document.getElementById("pikkujoulu-sisalto").innerHTML = "<p>Pikkujoulujen tietoja ei voitu ladata.</p>";
        }

        // Haetaan json-tiedosto //
        fetch("json/pikkujoulu.json")
            .then(function(response) {

                if(!response.ok) {
                    throw new Error("JSON-tiedoston haku epäonnistui: " + response.status);
                }

                return response.json();
            })

            .then(kerro)

            .catch(naytaVirhe);