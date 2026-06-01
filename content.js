function pridejRychlostiFIT() {
    // Najdeme menu s rychlostmi. FIT přehrávač obvykle používá atributy začínající na data-playback-rate-select
    const seznamRychlosti = document.querySelector('ul:has(a[data-playback-rate-select])');
    
    // Pokud se stránka ještě načítá a menu tam není, zkusíme to za sekundu znovu
    if (!seznamRychlosti) {
        setTimeout(pridejRychlostiFIT, 1000);
        return;
    }

    // Rychlosti, které chceš přidat (můžeš si libovolně upravit)
    const noveRychlosti = [2.5, 3, 3.5, 4];

    noveRychlosti.forEach(rychlost => {
        // Kontrola, zda už tato rychlost v menu náhodou neexistuje
        const existuje = seznamRychlosti.querySelector(`a[data-playback-rate-select="${rychlost}"]`);
        
        if (!existuje) {
            const li = document.createElement('li');
            const a = document.createElement('a');
            
            a.href = "#";
            a.setAttribute('data-playback-rate-select', rychlost);
            // Přidáme základní text, u FITu se často píše "2.5" nebo "2.5x"
            a.textContent = rychlost + "x"; 
            
            // FIT přehrávače občas vyžadují, aby kliknutí na nový odkaz vyvolalo stejnou akci jako u starých tlačítek.
            // Pokud by pouhé přidání do HTML nestačilo, tento klikací event přinutí video změnit rychlost:
            a.addEventListener('click', (e) => {
                e.preventDefault();
                const video = document.querySelector('video');
                if (video) {
                    video.playbackRate = rychlost;
                    
                    // Volitelné: Odznačíme ostatní aktivní položky v menu a označíme tuto jako aktivní
                    seznamRychlosti.querySelectorAll('a').forEach(el => el.classList.remove('vjs-selected', 'active'));
                    a.classList.add('active');
                }
            });

            li.appendChild(a);
            seznamRychlosti.appendChild(li);
        }
    });
}

// Spustíme hned po načtení skriptu
pridejRychlostiFIT();
