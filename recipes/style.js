// ── RECIPE DATA ──
const recipes = {
    sharbat: {
        title: 'Kaji Nemu Sharbat',
        category: 'Drinks',
        time: '5 min',
        servings: '2 glasses',
        difficulty: 'Easy',
        ingredients: [
            '2 Kaji Nemu (juiced)',
            '2 cups chilled water',
            '2 tbsp sugar or honey',
            '¼ tsp black salt',
            '¼ tsp roasted cumin powder',
            'Ice cubes',
            'Fresh mint (optional)',
        ],
        steps: [
            'Squeeze the juice of 2 Kaji Nemu into a jug. Remove seeds.',
            'Add sugar or honey and stir until fully dissolved.',
            'Pour in chilled water and mix well.',
            'Add black salt and roasted cumin powder. Stir.',
            'Pour over ice, garnish with mint, and serve immediately.',
        ],
        tip: '💡 Tip: Use rock salt instead of table salt for an authentic Assamese flavour.',
    },
    achar: {
        title: 'Nemu Achar (Lemon Pickle)',
        category: 'Pickles',
        time: '30 min + 1 week rest',
        servings: '1 jar',
        difficulty: 'Medium',
        ingredients: [
            '500g Kaji Nemu',
            '3 tbsp salt',
            '1 tsp turmeric',
            '2 tsp red chilli powder',
            '1 tsp mustard seeds',
            '3 tbsp mustard oil',
            '5–6 dried red chillies',
        ],
        steps: [
            'Wash and dry the lemons completely. Cut each into 8 pieces.',
            'Mix salt and turmeric with the lemon pieces. Leave in sun for 2 days.',
            'Heat mustard oil until smoking, let it cool slightly.',
            'Add mustard seeds and dried chillies to the oil. Let them splutter.',
            'Add chilli powder, then the salted lemon pieces. Mix well.',
            'Transfer to a sterilised glass jar. Let it rest for 7 days before eating.',
        ],
        tip: '💡 Tip: Shake the jar daily during the resting week for even flavour distribution.',
    },
    dal: {
        title: 'Nemu Dal',
        category: 'Curries',
        time: '25 min',
        servings: '3–4 people',
        difficulty: 'Easy',
        ingredients: [
            '1 cup masoor dal (red lentils)',
            '1 Kaji Nemu (juiced)',
            '1 medium onion, chopped',
            '2 cloves garlic',
            '1 tsp turmeric',
            '1 tsp mustard seeds',
            '2 tbsp mustard oil',
            'Salt to taste',
            'Fresh coriander',
        ],
        steps: [
            'Rinse the dal and boil with turmeric and salt until soft (about 15 min).',
            'Heat mustard oil in a pan. Add mustard seeds until they splutter.',
            'Add chopped onion and garlic. Fry until golden.',
            'Pour the cooked dal into the pan. Simmer for 5 minutes.',
            'Turn off heat. Squeeze Kaji Nemu juice in and stir.',
            'Garnish with fresh coriander and serve hot with rice.',
        ],
        tip: '💡 Tip: Always add the lemon juice after turning off the heat — heat kills the fresh flavour.',
    },
    cha: {
        title: 'Nemu Cha (Lemon Tea)',
        category: 'Drinks',
        time: '10 min',
        servings: '2 cups',
        difficulty: 'Easy',
        ingredients: [
            '2 cups water',
            '1 tsp Assam tea leaves (or 2 tea bags)',
            '½ Kaji Nemu (juiced)',
            '1 inch fresh ginger, grated',
            '1–2 tsp honey or sugar',
            'Pinch of black pepper (optional)',
        ],
        steps: [
            'Bring water to a boil in a saucepan.',
            'Add grated ginger and let it simmer for 2 minutes.',
            'Add tea leaves or bags and steep for 3 minutes.',
            'Strain into cups. Add honey or sugar and stir.',
            'Squeeze Kaji Nemu juice in and serve hot.',
        ],
        tip: '💡 Tip: Skip milk entirely — Kaji Nemu tea is best enjoyed black for maximum aroma.',
    },
    salad: {
        title: 'Khorisa & Nemu Salad',
        category: 'Salads',
        time: '15 min',
        servings: '2 people',
        difficulty: 'Easy',
        ingredients: [
            '100g khorisa (fermented bamboo shoot)',
            '1 Kaji Nemu (juiced)',
            '2 green chillies, sliced',
            '1 small onion, thinly sliced',
            '1 tbsp mustard oil',
            'Salt to taste',
            'Fresh coriander',
        ],
        steps: [
            'Rinse the khorisa well and drain any excess liquid.',
            'Combine khorisa with sliced onion and green chillies in a bowl.',
            'Drizzle with mustard oil and mix.',
            'Squeeze Kaji Nemu juice over the top. Add salt.',
            'Toss well, garnish with coriander, and serve fresh.',
        ],
        tip: '💡 Tip: The salad tastes even better after 10 minutes of resting — the lemon juice softens the bamboo shoot.',
    },
    payox: {
        title: 'Nemu Payox (Lemon Kheer)',
        category: 'Desserts',
        time: '40 min',
        servings: '4 people',
        difficulty: 'Medium',
        ingredients: [
            '1 litre full-fat milk',
            '½ cup short-grain rice (washed)',
            '4 tbsp sugar',
            '1 tsp Kaji Nemu zest',
            '1 tbsp Kaji Nemu juice',
            '4 cardamom pods, crushed',
            'Pinch of saffron (optional)',
            'Chopped pistachios to garnish',
        ],
        steps: [
            'Bring milk to a boil in a heavy-bottomed pan on medium heat.',
            'Add washed rice and stir continuously to prevent sticking.',
            'Cook on low heat for 25–30 min, stirring, until thick and creamy.',
            'Add sugar, cardamom, and saffron. Stir for 5 more minutes.',
            'Remove from heat. Stir in Kaji Nemu zest and juice.',
            'Serve warm or chilled, garnished with pistachios.',
        ],
        tip: '💡 Tip: Add the lemon juice only after removing from heat to keep the brightness of the flavour.',
    },
};

// ── FILTER ──
const filterBtns = document.querySelectorAll('.filter-btn');
const recipeCards = document.querySelectorAll('.recipe-card');
const recipeCount = document.getElementById('recipeCount');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        let count = 0;

        recipeCards.forEach(card => {
            const show = filter === 'all' || card.dataset.category === filter;
            card.style.display = show ? 'flex' : 'none';
            if (show) {
                count++;
                card.style.animation = 'fadeIn 0.3s ease';
            }
        });

        recipeCount.textContent = `${count} Recipe${count !== 1 ? 's' : ''}`;
    });
});

// ── MODAL ──
const overlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.getElementById('modalClose');

document.querySelectorAll('.view-recipe-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const key = btn.dataset.recipe;
        const r = recipes[key];
        if (!r) return;

        modalContent.innerHTML = `
            <span class="modal-tag">${r.category}</span>
            <h2>${r.title}</h2>
            <div class="modal-info-row">
                <span><i class="fa-regular fa-clock"></i> ${r.time}</span>
                <span><i class="fa-solid fa-users"></i> ${r.servings}</span>
                <span><i class="fa-solid fa-gauge-simple"></i> ${r.difficulty}</span>
            </div>
            <p class="modal-section-title">Ingredients</p>
            <ul class="modal-ingredients">
                ${r.ingredients.map(i => `<li>${i}</li>`).join('')}
            </ul>
            <p class="modal-section-title">Instructions</p>
            <ol class="modal-steps">
                ${r.steps.map((s, i) => `
                    <li>
                        <span class="step-num">${i + 1}</span>
                        <span>${s}</span>
                    </li>
                `).join('')}
            </ol>
            <div class="modal-tip">${r.tip}</div>
        `;

        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    });
});

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
}

// ── ANIMATION ──
const style = document.createElement('style');
style.textContent = `@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`;
document.head.appendChild(style);