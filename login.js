const SUPABASE_URL = "https://oacvzdpsvkcjrseadtdw.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hY3Z6ZHBzdmtjanJzZWFkdGR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5NTgyNzYsImV4cCI6MjA5NTUzNDI3Nn0.LfEMGCHmrIt4xSFf1ltgaldOrHm9wMpNW_HBWlpB4B4";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", async () => {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

    if(error){

        alert("Forkert email eller adgangskode");
        console.error(error);

        return;
    }

    console.log("Login succes:", data);

    window.location.href = "dashboard.html";

});