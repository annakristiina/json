        function kerro(data) {

            // Haetaan nykyiset säätiedot
            let saa = data.current_weather;

            // Tulostetaan lämpötila
            document.getElementById("lampotila").textContent = saa.temperature + " °C";

            // Muutetaan säätilan numerokoodi tekstiksi
            let kuvaus = "";

            switch (saa.weathercode) {
                case 0:
                    kuvaus = "Selkeää";
                    break;

                case 1:
                    kuvaus = "Enimmäkseen selkeää";
                    break;
                
                case 2:
                    kuvaus = "Puolipilvistä";
                    break;

                case 3:
                    kuvaus = "Pilvistä";
                    break;

                case 45:
                case 48:
                    kuvaus = "Sumua";
                    break;

                case 51:
                case 53:
                case 55:
                    kuvaus = "Tihkusadetta";
                    break;
                
                case 61:
                case 63:
                case 65:
                    kuvaus = "Vesisadetta";
                    break;
                
                case 71:
                case 73:
                case 75:
                    kuvaus = "Lumipyryä";
                    break;

                case 80:
                case 81:
                case 82:
                    kuvaus = "Sadekuuroja";
                    break;

                case 95:
                case 96:
                case 99:
                    kuvaus = "Ukkosta";
                    break;

                default:
                    kuvaus = "Säätilaa ei tunnistettu";
            }

            // Tulostetaan säätila
            document.getElementById("saa").textContent = "Säätila: " + kuvaus;

            // Tulostetaan tuulen nopeus
            document.getElementById("tuuli").textContent = "Tuulen nopeus: " + saa.windspeed + " km/h";

            // Tulostetaan tuulen suunta
            document.getElementById("suunta").textContent = "Tuulen suunta: " + saa.winddirection + "°";

            // Tulostetaan havaintoaika
            let havaintoaika = saa.time.substring(11, 16);

            document.getElementById("aika").textContent = "Havaintoaika: klo " + havaintoaika;
        }

        // Virhetilanteen käsittely
        function naytaVirhe(error) {
            console.error(error);

            document.getElementById("saa").textContent = "Säätietoja ei voitu hakea.";
        }

        // Haetaan Helsingin säätiedot Open-Meteosta
        fetch("https://api.open-meteo.com/v1/forecast?latitude=60.17&longitude=24.94&current_weather=true")

            .then(function(response) {
                if (!response.ok) {
                    throw new Error("Säätietojen haku epäonnistui: " + response.status);
                }

                return response.json();
            })

            .then(kerro)

            .catch(naytaVirhe);