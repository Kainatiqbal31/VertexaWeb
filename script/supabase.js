const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR6bmx6aXZ4dnJxa3R6ZG5qa2RvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQ5Mzc2MjYsImV4cCI6MjA1MDUxMzYyNn0.vvCjlkIi3dLFxQrKUYM7zgPjWbF_PT2F8S-8Eg_nu5c';
const SUPABASE_URL = "https://dznlzivxvrqktzdnjkdo.supabase.co";

var client = null;

document.addEventListener("DOMContentLoaded", (e) => {
    client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
})

async function loginFormAction() {
    event.preventDefault();
    let email = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let { data, error } = await client.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) console.error(error);
    if (data) console.info(data);
    window.location = "/homepage.html";
}

async function signupFormAction() {
    event.preventDefault();
    let username = document.getElementById("signup-username").value;
    let email = document.getElementById("signup-email").value;
    let password = document.getElementById("signup-password").value;
    let { data, error } = await client.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                username: username
            }
        }
    });

    if (error) console.error(error);
}

async function logout() {
    let { error } = await supabase.auth.signOut()
    if (error) console.error(error);
}

async function getCurrentUser() {
    return await client.auth.getUser()
}
