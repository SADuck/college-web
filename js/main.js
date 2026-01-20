// Mock Data
const recipes = [
    {
        id: 1,
        title: "Classic Beef Wellington",
        category: "Dinner",
        image: "https://www.foodandwine.com/thmb/8NmV5EvwJk5ohQocumX2SBCK-dI=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/beef-wellington-FT-RECIPE0321-c9a63fccde3b45889ad78fdad078153f.jpg",
        prepTime: "2 hrs",
        servings: 4,
        description: "A luxurious main dish consisting of filet mignon coated with pâté and duxelles, wrapped in puff pastry.",
        ingredients: [
            "2 lbs beef tenderloin",
            "1 lb puff pastry",
            "1/2 lb mushrooms",
            "4 slices parma ham",
            "2 tbsp Dijon mustard",
            "1 egg yolk"
        ],
        instructions: [
            "Season the beef and sear it in a hot pan.",
            "Finely chop mushrooms and cook until dry (duxelles).",
            "Lay out parma ham on cling film, spread duxelles, then place beef.",
            "Roll tight and chill.",
            "Wrap in puff pastry, glaze with egg yolk.",
            "Bake at 400°F (200°C) for 25-30 minutes."
        ]
    },
    {
        id: 2,
        title: "Creamy Tuscan Chicken",
        category: "Dinner",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&h=800&q=80",
        prepTime: "40 mins",
        servings: 3,
        description: "Tender chicken breasts in a rich garlic parmesan cream sauce with spinach and sun-dried tomatoes.",
        ingredients: [
            "3 chicken breasts",
            "2 tbsp olive oil",
            "1 cup heavy cream",
            "1/2 cup parmesan cheese",
            "1 cup fresh spinach",
            "1/3 cup sun-dried tomatoes"
        ],
        instructions: [
            "Season and pan-sear chicken until golden.",
            "Remove chicken, sauté garlic in the same pan.",
            "Add cream, parmesan, and simmer.",
            "Stir in spinach and tomatoes.",
            "Return chicken to pan and simmer for 10 minutes."
        ]
    },
    {
        id: 3,
        title: "Berry Bliss Pancakes",
        category: "Breakfast",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&h=800&q=80",
        prepTime: "25 mins",
        servings: 2,
        description: "Fluffy buttermilk pancakes topped with fresh mixed berries and maple syrup.",
        ingredients: [
            "1.5 cups flour",
            "3.5 tsp baking powder",
            "1.25 cups milk",
            "1 egg",
            "1 cup mixed berries"
        ],
        instructions: [
            "Whisk dry ingredients together.",
            "Mix wet ingredients and combine with dry.",
            "Fold in berries gently.",
            "Pour batter onto hot griddle.",
            "Cook until bubbles form, flip and cook until golden."
        ]
    },
    {
        id: 4,
        title: "Avocado Toast Royale",
        category: "Breakfast",
        image: "https://www.eatingwell.com/thmb/PM3UlLhM0VbE6dcq9ZFwCnMyWHI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/EatingWell-April-Avocado-Toast-Directions-04-5b5b86524a3d4b35ac4c57863f6095dc.jpg",
        prepTime: "15 mins",
        servings: 1,
        description: "Crispy sourdough topped with smashed avocado, poached egg, and chili flakes.",
        ingredients: [
            "2 slices sourdough bread",
            "1 ripe avocado",
            "2 eggs",
            "Chili flakes",
            "Salt & Pepper"
        ],
        instructions: [
            "Toast the bread.",
            "Mash avocado with salt and pepper.",
            "Poach eggs in simmering water.",
            "Assemble: Bread, Avocado, Egg, Spices."
        ]
    },
    {
        id: 5,
        title: "Mediterranean Quinoa Salad",
        category: "Lunch",
        image: "https://images.unsplash.com/photo-1554502078-ef0fc409efce?auto=format&fit=crop&w=800&h=800&q=80",
        prepTime: "20 mins",
        servings: 2,
        description: "A healthy and refreshing salad with quinoa, cucumbers, tomatoes, olives, and feta.",
        ingredients: [
            "1 cup cooked quinoa",
            "1 cucumber, diced",
            "1 cup cherry tomatoes",
            "1/2 cup kalamata olives",
            "1/2 cup feta cheese"
        ],
        instructions: [
            "Cook quinoa and let cool.",
            "Chop all vegetables.",
            "Combine ingredients in a bowl.",
            "Drizzle with olive oil and lemon dressing."
        ]
    },
    {
        id: 6,
        title: "Spicy Shrimp Tacos",
        category: "Lunch",
        image: "https://mccormick.widen.net/content/c7zqwxqym7/jpeg/shrimp_tacos_with_cilantro_lime_slaw_0421_1376x774.jpeg",
        prepTime: "30 mins",
        servings: 3,
        description: "Zesty shrimp tacos with cilantro lime slaw and chipotle mayo.",
        ingredients: [
            "1 lb shrimp, peeled",
            "Corn tortillas",
            "Cabbage slaw",
            "Lime juice",
            "Chipotle mayo"
        ],
        instructions: [
            "Marinate shrimp in lime and chili powder.",
            "Sauté shrimp quickly over high heat.",
            "Warm tortillas.",
            "Assemble tacos with slaw and sauce."
        ]
    }
];

// DOMContentLoaded Event
document.addEventListener('DOMContentLoaded', () => {
    // Determine current page
    const path = window.location.pathname;

    if (path.includes('index.html') || path === '/') {
        loadFeaturedRecipes();
    } else if (path.includes('recipes.html')) {
        loadAllRecipes();
        setupSearchAndFilter();
        // Handle filter from URL if present
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        if (category) filterRecipes(category);
    } else if (path.includes('recipe-detail.html')) {
        loadRecipeDetail();
    } else if (path.includes('add-recipe.html')) {
        setupFormValidation();
    } else if (path.includes('contact.html')) {
        setupContactForm();
    }
});

/**
 * Loads the first 3 recipes for the home page
 */
function loadFeaturedRecipes() {
    const featuredContainer = document.getElementById('featured-recipes');
    if (!featuredContainer) return;

    const featured = recipes.slice(0, 3);
    let html = '';

    featured.forEach(recipe => {
        html += createRecipeCard(recipe);
    });

    featuredContainer.innerHTML = html;
}

/**
 * Loads all recipes into the grid
 */
function loadAllRecipes(items = recipes) {
    const grid = document.getElementById('recipe-grid');
    if (!grid) return;

    grid.innerHTML = '';

    if (items.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center text-white-50"><h3>No recipes found.</h3></div>';
        return;
    }

    items.forEach(recipe => {
        grid.innerHTML += createRecipeCard(recipe);
    });
}

/**
 * Creates HTML for a recipe card
 */
function createRecipeCard(recipe) {
    return `
        <div class="col-md-4 mb-4 fade-in">
            <div class="card recipe-card">
                <img src="${recipe.image}" class="card-img-top" alt="${recipe.title}">
                <div class="card-body">
                    <span class="badge bg-warning text-dark mb-2">${recipe.category}</span>
                    <h5 class="card-title">${recipe.title}</h5>
                    <p class="card-text text-white-50 small">${recipe.description.substring(0, 60)}...</p>
                    <div class="d-flex justify-content-between align-items-center mt-3">
                        <small class="text-white-50"><i class="bi bi-clock"></i> ${recipe.prepTime}</small>
                        <a href="recipe-detail.html?id=${recipe.id}" class="btn btn-sm btn-outline-gold">View Recipe</a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/**
 * Sets up Search and Filter listeners
 */
function setupSearchAndFilter() {
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = recipes.filter(r =>
                r.title.toLowerCase().includes(term) ||
                r.description.toLowerCase().includes(term)
            );
            loadAllRecipes(filtered);
        });
    }

    if (filterBtns) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                document.querySelector('.filter-btn.active').classList.remove('active');
                btn.classList.add('active');

                const category = btn.getAttribute('data-filter');
                filterRecipes(category);
            });
        });
    }
}

function filterRecipes(category) {
    if (category === 'all') {
        loadAllRecipes(recipes);
    } else {
        const filtered = recipes.filter(r => r.category.toLowerCase() === category.toLowerCase());
        loadAllRecipes(filtered);
    }
}

/**
 * Loads details for a specific recipe
 */
function loadRecipeDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));
    const recipe = recipes.find(r => r.id === id);

    if (!recipe) {
        document.querySelector('.container').innerHTML = '<div class="alert alert-danger mt-5">Recipe not found!</div>';
        return;
    }

    document.getElementById('recipe-image').src = recipe.image;
    document.getElementById('recipe-title').textContent = recipe.title;
    document.getElementById('recipe-category').textContent = recipe.category;
    document.getElementById('recipe-time').textContent = recipe.prepTime;
    document.getElementById('recipe-servings').textContent = recipe.servings + ' Servings';
    document.getElementById('recipe-desc').textContent = recipe.description;

    const ingList = document.getElementById('ingredients-list');
    recipe.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.className = 'list-group-item bg-transparent text-light border-secondary';
        li.innerHTML = `<i class="bi bi-check2 text-warning me-2"></i>${ing}`;
        ingList.appendChild(li);
    });

    const instrList = document.getElementById('instructions-list');
    recipe.instructions.forEach((step, index) => {
        const li = document.createElement('li');
        li.className = 'list-group-item bg-transparent text-light border-secondary mb-2';
        li.innerHTML = `<span class="badge rounded-pill bg-warning text-dark me-2">${index + 1}</span> ${step}`;
        instrList.appendChild(li);
    });
}

/**
 * Form Validation
 */
function setupFormValidation() {
    const form = document.getElementById('addRecipeForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple check
        if (form.checkValidity()) {
            alert('Recipe Submitted Successfully! (This is a demo)');
            form.reset();
        } else {
            e.stopPropagation();
            form.classList.add('was-validated');
        }
    });
}

/**
 * Contact Form Handler
 */
function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Message Sent! We will get back to you soon.');
        form.reset();
    });
}
