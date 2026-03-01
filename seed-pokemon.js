const pokemons = [
    { name: 'Bulbasaur', type: 'Grass', hp: 45, attack: 49, defense: 49, sp_atk: 65, sp_def: 65, speed: 45 },
    { name: 'Charmander', type: 'Fire', hp: 39, attack: 52, defense: 43, sp_atk: 60, sp_def: 50, speed: 65 },
    { name: 'Squirtle', type: 'Water', hp: 44, attack: 48, defense: 65, sp_atk: 50, sp_def: 64, speed: 43 },
    { name: 'Pikachu', type: 'Electric', hp: 35, attack: 55, defense: 40, sp_atk: 50, sp_def: 50, speed: 90 },
    { name: 'Jigglypuff', type: 'Normal', hp: 115, attack: 45, defense: 20, sp_atk: 45, sp_def: 25, speed: 20 },
    { name: 'Gengar', type: 'Ghost', hp: 60, attack: 65, defense: 60, sp_atk: 130, sp_def: 75, speed: 110 },
    { name: 'Snorlax', type: 'Normal', hp: 160, attack: 110, defense: 65, sp_atk: 65, sp_def: 110, speed: 30 },
    { name: 'Mewtwo', type: 'Psychic', hp: 106, attack: 110, defense: 90, sp_atk: 154, sp_def: 90, speed: 130 },
    { name: 'Dragonite', type: 'Dragon', hp: 91, attack: 134, defense: 95, sp_atk: 100, sp_def: 100, speed: 80 },
    { name: 'Arcanine', type: 'Fire', hp: 90, attack: 110, defense: 80, sp_atk: 100, sp_def: 80, speed: 95 },
    { name: 'Alakazam', type: 'Psychic', hp: 55, attack: 50, defense: 45, sp_atk: 135, sp_def: 95, speed: 120 },
    { name: 'Gyarados', type: 'Water', hp: 95, attack: 125, defense: 79, sp_atk: 60, sp_def: 100, speed: 81 },
    { name: 'Lapras', type: 'Water', hp: 130, attack: 85, defense: 80, sp_atk: 85, sp_def: 95, speed: 60 },
    { name: 'Eevee', type: 'Normal', hp: 55, attack: 55, defense: 50, sp_atk: 45, sp_def: 65, speed: 55 },
    { name: 'Machamp', type: 'Fighting', hp: 90, attack: 130, defense: 80, sp_atk: 65, sp_def: 85, speed: 55 }
];

async function seed() {
    console.log("Iniciando inserción de 15 Pokemon...");
    let successCount = 0;
    for (const p of pokemons) {
        try {
            const res = await fetch('http://localhost:3000/pokemon', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(p)
            });

            if (res.ok) {
                console.log(`✅ ¡Pokemon ${p.name} insertado!`);
                successCount++;
            } else {
                const err = await res.text();
                console.log(`❌ Error insertando ${p.name}:`, err);
            }
        } catch (e) {
            console.log(`❌ Error de conexión al insertar ${p.name}. ¿Está el servidor encendido?`);
        }
    }
    console.log(`\nProceso completado. ${successCount}/15 insertados con éxito.`);
}

seed();
