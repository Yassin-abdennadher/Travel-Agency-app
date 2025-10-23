var btnsearch = document.getElementById('sear');
var inpsearch = document.getElementById('inpsea');
var inprech = document.getElementById('voy1');
var inpdated = document.getElementById('dated');
var btnrech = document.getElementById('rech');

btnsearch.addEventListener('click', () => {
    // Récupérer la valeur AU MOMENT du clic
    let searchterm = inpsearch.value.toLowerCase().trim();

    fetch('./destination.json')
        .then(res => res.json())
        .then(data => {
            const mydestfiltre = data.destinations.filter(dest =>
                dest.ville.toLowerCase().includes(searchterm) ||
                dest.pays.toLowerCase().includes(searchterm)
            );

            console.log(mydestfiltre);

            // Extraire les noms des villes trouvées
            let villesTrouvees = mydestfiltre.map(dest => dest.ville);

            if (villesTrouvees.length > 0) {
                alert(`Les villes trouvées sont : ${villesTrouvees.join(', ')}`);
            } else {
                alert('Aucune ville trouvée pour votre recherche.');
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
            alert('Erreur lors de la recherche');
        });
});

btnrech.addEventListener('click', () => {
    // Récupérer la valeur AU MOMENT du clic
    let searchterm1 = inprech.value.toLowerCase().trim();
    let searchd = inpdated.value;
    console.log(searchd);

    fetch('./vol.json')
        .then(res1 => res1.json())
        .then(data1 => {
            const voyfiltre = data1.volsg.filter(v =>
                v.destination.toLowerCase().includes(searchterm1) &&
                v.vols.some(vol => vol.date_depart == searchd)
            );
            console.log(voyfiltre);

            voytrouve = voyfiltre.map(vt => vt.destination);

            if (voyfiltre.length > 0) {
                let message = "✈️ VOLS DISPONIBLES :\n\n";

                voyfiltre.forEach(destination => {
                    destination.vols.forEach(vol => {
                        if (vol.date_depart === searchd) {
                            message += `• ${destination.destination} - ${vol.compagnie}\n`;
                            message += `  ${vol.heure_depart} → ${vol.heure_arrivee} | ${vol.prix}€\n\n`;
                        }
                    });
                });

                alert(message);
            } else {
                alert(`Aucun vol ${searchterm1} le ${searchd}`);
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
            alert('Erreur lors de la recherche');
        });

})

