
console.log("JavaScript Connected");

const SUPABASE_URL = "https://kxfigkowuijpjzimclkz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt4Zmlna293dWlqcGp6aW1jbGt6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwNDU1NjksImV4cCI6MjA3MTYyMTU2OX0.V-ioUE_nEYCVlC98oK37EPzjkNoFdt_IDa74Y-k3XMU";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Login Bar Elements:
const loginBtn = document.getElementById('login');
const signinBtn = document.querySelector('#singin');
const passwordInput = document.getElementById('password');
const emailInput = document.getElementById('email');


const loginSection = document.getElementById('loginBar');
const mainSection = document.querySelector('.main');
const logoutBtn = document.getElementById('logout-btn');
const appList = document.getElementById('recipe-list');
const appFrom = document.getElementById('recipe-form');
const mainTitle = document.getElementById('title');
const mainCategory = document.getElementById('category');
const mainIngredients = document.getElementById('ingredients');
const mainInstructions = document.getElementById('instructions');
const editOutput = document.getElementById('edit');
const deleteOutput = document.getElementById('delete');


// =======================

signinBtn.addEventListener('click', async (e) => {

    e.preventDefault()
    // console.log("clicked");


    const email = emailInput.value;
    const password = passwordInput.value;

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
        alert("Error : " + error.message);

    } else {
        alert("Success Sign Up", data);
    };
});

loginBtn.addEventListener('click', async (e) => {
    e.preventDefault();

    // console.log("clicked");

    const email = emailInput.value;
    const password = passwordInput.value;

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
        alert("Login Error: " + error.message);
    } else {
        alert("Login Successfull !");
        mainSection.classList.remove("hidden");
        loginSection.classList.add('hidden');
    };
});

// ==========================

logoutBtn.addEventListener('click', async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
        alert("Logout Error: " + error.message);
    } else {
        alert("Logout Successfull !");
        mainSection.classList.add("hidden");
        loginSection.classList.remove("hidden");
        emailInput.value = "";
        passwordInput.value = "";
    }
});


// ==========================

appFrom.addEventListener('submit', async (e) => {
    e.preventDefault()

    const { error, data } = await supabase.from("recipes").insert({
        title: mainTitle.value,
        category: mainCategory.value,
        instructions: mainInstructions.value,
        ingredients: mainIngredients.value
    });
    if (error) {
        alert("Logout Error: " + error.message);
    } else {
        loadRecipes();
        appFrom.reset();
    };

})

async function loadRecipes() {
    const { data, error } = await supabase.from("recipes").select("*");

    if (error) {
        alert("Error loading recipes: " + error.message);
        return;
    }

    appList.innerHTML = "";

    data.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "bg-gray-100 p-3 rounded shadow flex justify-between items-start";
        card.className = "bg-gray-100 p-3 rounded shadow flex flex-col gap-3";
        card.innerHTML = `
         <div class="w-[100%] flex justify-between items-center">
            <div>
            <h3 class="text-lg font-bold break-words">${recipe.title}</h3>
            <p class="text-sm text-gray-600 break-words">${recipe.category}</p>
            <p class="break-words"><strong>Ingredients:</strong> ${recipe.ingredients}</p>
            <p class="break-words"><strong>Instructions:</strong> ${recipe.instructions}</p>
           </div>
  <div class="flex gap-2">
    <button class="bg-green-600 text-white px-2 py-1 rounded">Edit</button>
    <button class="bg-red-600 text-white px-2 py-1 rounded delete-btn" data-id="${recipe.id}">Delete</button>
  </div>
  </div>
`;

        appList.appendChild(card);
        checkUser();
    });

};

async function checkUser() {
    const { data, error } = await supabase.auth.getSession();

    if (data.session) {
        mainSection.classList.remove("hidden");
        loginSection.classList.add("hidden");
        loadRecipes();
    } else {
        mainSection.classList.add("hidden");
        loginSection.classList.remove("hidden");
    }
}



