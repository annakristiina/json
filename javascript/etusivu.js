function kerro(obj) {
            let tiedot = "";

            // Otsikko ja kuvaus //
            tiedot += "<h1>" + obj.otsikko + "</h1>";
            tiedot += "<p>" + obj.kuvaus + "</p>";

            // Kuva //
            tiedot += "<p>";
            tiedot += "<img src='" + obj.kuva + "' alt='Tietokone-aiheinen kuva' class='json-kuva'>";
            tiedot += "</p>";

            // Opintojakson tiedot //
            tiedot += "<h3>Opintojakso ";
            tiedot += obj.opintojakso.nimi + " " + obj.opintojakso.tunnus + " " + obj.opintojakso.opintopisteet + " op" + "</h3>";

            // Sisältö //
            tiedot += "<ul>";

            for (let i = 0; i < obj.sisalto.length; i++) {
                tiedot += "<li>" + obj.sisalto[i] + "</li>";
            }
            tiedot += "</ul>";

            // Linkit //
            tiedot += "<h3>Linkit</h3>";

            tiedot += "<ul>";
            
                for (i = 0; i < obj.tekniikat.length; i++) {
                    tiedot += "<li>";
                    tiedot += obj.tekniikat[i].aihe + " ";

                    tiedot += "<a href='" + obj.tekniikat[i].linkki + "' target='_blank'>";
                    tiedot += obj.tekniikat[i].linkki;
                    tiedot += "</a>";

                    tiedot += "</li>";
                }

            tiedot += "</ul>"

            // Tulostetaan tiedot sivulle //
            document.getElementById("json-sisalto").innerHTML = tiedot;
        }

        // Virhetilanteen käsittely //
        function naytaVirhe(error) {
            console.error(error);
            document.getElementById("json-sisalto").innerHTML = "<p>Tietoja ei voitu ladata.</p>";
        }

        // Haetaan json-tiedosto //
        fetch("json/etusivu.json")
            .then(function(response) {
                if (!response.ok) {
                    throw new Error("JSON-tiedoston haku epäonnistui: " + response.status);
                }
                return response.json();
            })
            .then(kerro)
            .catch(naytaVirhe);