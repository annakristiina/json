async function haeLiikennekamerat() {

    const url = "https://tie.digitraffic.fi/api/weathercam/v1/stations/C01513/data";

    const tulostus = document.getElementById("kamerakuvat");

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Kameratietojen hakeminen epäonnistui.");
        }

        const data = await response.json();

        console.log(data);

        tulostus.innerHTML = "";

        data.presets.forEach(kamera => {

            const kuvaUrl = `https://weathercam.digitraffic.fi/${kamera.id}.jpg`;

            const aika = new Date(kamera.measuredTime)
                .toLocaleString("fi-FI");

            tulostus.innerHTML += `
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100">
                        <div class="card-body">
                            <h5 class="card-title">Liikennekamera ${kamera.id}</h5>
                            <p>Kuvan päivitysaika: ${aika}</p>
                            <img src="${kuvaUrl}"
                                 class="img-fluid"
                                 alt="Liikennekameran kuva ${kamera.id}">
                        </div>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.error("Virhe:", error);
        tulostus.innerHTML = "<p>Kamerakuvien hakeminen epäonnistui.</p>";
    }
}

haeLiikennekamerat();
