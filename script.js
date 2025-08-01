
document.addEventListener('DOMContentLoaded', () => {
    const TEAM_MEMBERS = ['Oliver Bianchi', 'Josefa Alvarez', 'Sayen Altamirano', 'Maite Perez B.', 'Ricardo Acevedo'];

    // --- Offline Food Data ---
    const foodData = {
        "Tim Tams": {
            english: `A beloved Australian icon, the Tim Tam is a chocolate-malted biscuit with a light chocolate cream filling, all coated in a thin layer of textured chocolate. It's famous for the "Tim Tam Slam," where you bite off opposite corners and use the biscuit as a straw for a hot beverage like coffee or hot chocolate. The biscuit's structure melts from the inside out, delivering a rush of chocolatey goodness.`,
            spanish: `Un ícono australiano muy querido, el Tim Tam es una galleta de malta y chocolate con un ligero relleno de crema de chocolate, todo cubierto por una fina capa de chocolate texturizado. Es famoso por el "Tim Tam Slam", donde se muerden las esquinas opuestas y se usa la galleta como popote para una bebida caliente como café o chocolate caliente. La estructura de la galleta se derrite de adentro hacia afuera, brindando una explosión de sabor a chocolate.`
        },
        "Anzac Biscuits": {
            english: `Anzac biscuits have a deep connection to Australian and New Zealand history, associated with the Australian and New Zealand Army Corps (ANZAC) from World War I. These sweet, hardtack-like biscuits were sent by wives and women's groups to soldiers abroad because the ingredients (oats, flour, golden syrup, coconut) do not spoil easily and could survive long naval journeys. They are eggless, a key feature as eggs were scarce during the war.`,
            spanish: `Las galletas Anzac tienen una profunda conexión con la historia de Australia y Nueva Zelanda, asociadas con el Cuerpo de Ejército de Australia y Nueva Zelanda (ANZAC) de la Primera Guerra Mundial. Estas galletas dulces y duras eran enviadas por esposas y grupos de mujeres a los soldados en el extranjero porque sus ingredientes (avena, harina, sirope dorado, coco) no se echan a perder fácilmente y podían sobrevivir largos viajes por mar. No llevan huevo, una característica clave ya que los huevos escaseaban durante la guerra.`
        },
        "Meat Pie": {
            english: `The meat pie is considered an Australian national dish. It's a hand-sized pie filled with minced or diced meat and rich gravy, often with onions, mushrooms, or cheese. Traditionally eaten as a takeaway food, it's a staple at sporting events, especially Australian rules football matches. A common way to eat it is with a generous dollop of tomato sauce (ketchup) on top.`,
            spanish: `El pastel de carne es considerado un plato nacional australiano. Es un pastel del tamaño de la mano relleno de carne picada o en cubos y una rica salsa gravy, a menudo con cebolla, champiñones o queso. Tradicionalmente se come como comida para llevar y es un alimento básico en eventos deportivos, especialmente en los partidos de fútbol de reglas australianas. Una forma común de comerlo es con una generosa cucharada de salsa de tomate (kétchup) por encima.`
        },
        "Pavlova": {
            english: `Named after the Russian ballerina Anna Pavlova during her tour of Australia and New Zealand in the 1920s, this dessert is a source of friendly rivalry between the two nations, both claiming its invention. A Pavlova has a crisp meringue crust with a soft, light, marshmallow-like center. It's traditionally decorated with a layer of whipped cream and a colorful assortment of fresh fruit like kiwi, passionfruit, berries, and strawberries.`,
            spanish: `Nombrado en honor a la bailarina rusa Anna Pavlova durante su gira por Australia y Nueva Zelanda en la década de 1920, este postre es fuente de una rivalidad amistosa entre ambas naciones, ya que ambas reclaman su invención. La Pavlova tiene una base de merengue crujiente por fuera y un centro suave y ligero, similar al malvavisco. Tradicionalmente se decora con una capa de crema batida y una colorida variedad de frutas frescas como kiwi, maracuyá, bayas y fresas.`
        },
        "Fairy Bread": {
            english: `Fairy Bread is a simple yet quintessential Australian treat, especially popular at children's birthday parties. It consists of slices of plain white bread, spread with butter or margarine, and covered in "hundreds and thousands" (nonpareils or colorful sprinkles). It's typically cut into triangles. Its charm lies in its simplicity, nostalgia, and vibrant, fun appearance.`,
            spanish: `El "Fairy Bread" (pan de hadas) es una delicia australiana simple pero fundamental, especialmente popular en las fiestas de cumpleaños infantiles. Consiste en rebanadas de pan de molde blanco, untadas con mantequilla o margarina, y cubiertas con "hundreds and thousands" (chispas o grageas de colores). Típicamente se corta en triángulos. Su encanto reside en su simplicidad, nostalgia y su apariencia vibrante y divertida.`
        },
        "Australian Flag": {
            english: `Australian cuisine is a vibrant mix of culinary traditions, with iconic dishes and unique local specialties. Some of the most famous Australian foods include Vegemite, Tim Tams, Anzac biscuits, meat pies, and Pavlova. Besides, the country boasts a rich selection of seafood, native ingredients, and BBQ traditions. Fun fact: In Australia, kids love a snack called "fairy bread" — it's just white bread with butter and colorful sprinkles on top! It’s super easy to make and is often served at birthday parties. It might look like dessert, but in Australia, it’s a party classic!`,

            spanish: `La cocina australiana es una vibrante mezcla de tradiciones culinarias, con platos icónicos y especialidades locales únicas. Algunos de los platos australianos más famosos incluyen Vegemite, Tim Tams, galletas Anzac, pasteles de carne y Pavlova. Además, el país presume de una rica selección de mariscos, ingredientes autóctonos y tradiciones de barbacoa. Dato curioso: En Australia, a los niños les encanta un refrigerio llamado "pan de hadas": ¡es simplemente pan blanco con mantequilla y chispas de colores por encima! Es facilísimo de preparar y se suele servir en fiestas de cumpleaños. Puede parecer un postre, pero en Australia, ¡es un clásico de las fiestas! `
        }
    };

    const getFoodDetails = (foodName) => {
        return foodData[foodName] || {
            english: "Details could not be loaded for this item.",
            spanish: "No se pudieron cargar los detalles para este artículo."
        };
    };

    // --- DOM Manipulation ---
    const foodGrid = document.getElementById('food-grid');
    const teamContainer = document.getElementById('team-members');

    // Populate team members
    TEAM_MEMBERS.forEach(name => {
        const p = document.createElement('p');
        p.className = 'text-brand-accent text-lg';
        p.textContent = name;
        teamContainer.appendChild(p);
    });

    // Add event listener for card flips
    foodGrid.addEventListener('click', (e) => {
        const cardContainer = e.target.closest('.food-card-container');
        if (!cardContainer) return;

        cardContainer.classList.toggle('is-flipped');

        const isFlipped = cardContainer.classList.contains('is-flipped');
        const backFace = cardContainer.querySelector('.food-card-back');
        const isLoaded = backFace.hasAttribute('data-loaded');

        if (isFlipped && !isLoaded) {
            backFace.setAttribute('data-loaded', 'true'); // Prevent multiple loads
            
            const foodName = cardContainer.dataset.foodName;
            const details = getFoodDetails(foodName);

            let detailsHtml = `
              <div class="text-left text-brand-light/90 font-light w-full h-full overflow-y-auto p-4">
                  <h4 class="text-brand-gold mt-2 mb-2 text-lg font-semibold">Description</h4>
                  <p class="text-sm whitespace-pre-wrap">${details.english}</p>
                  <h4 class="text-brand-gold mt-6 mb-2 text-lg font-semibold">En Español</h4>
                  <p class="text-sm whitespace-pre-wrap">${details.spanish}</p>
              </div>`;
            
            backFace.innerHTML = detailsHtml;
        }
    });
});
