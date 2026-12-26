
async function loginWithGoogle() {
    const { data, error } =
        await supabaseClient.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo:
                    "https://muhammedsherifkm.github.io/Sher/"
            }
        });

    if (error) {
        alert(error.message);
        return;
    }
}

async function loginWithEmail(email, password) {
    const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

    if (error) {
        alert(error.message);
        return;
    }

    window.location.reload();
}
