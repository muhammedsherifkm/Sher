
async function loginWithGoogle(role = "seeker") {
    try {
        if (!window.supabaseClient) {
            throw new Error("Supabase client is not initialized.");
        }

        localStorage.setItem("quickhire_role", role);

        const { error } =
            await window.supabaseClient.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo:
                        "https://muhammedsherifkm.github.io/Sher/"
                }
            });

        if (error) {
            throw error;
        }

    } catch (error) {
        console.error("Google Login Error:", error);
        alert(error.message);
    }
}

window.loginWithGoogle = loginWithGoogle;

window.supabaseClient?.auth.onAuthStateChange(
    (event, session) => {
        if (
            (event === "SIGNED_IN" || event === "INITIAL_SESSION") &&
            session?.user
        ) {
            const role =
                localStorage.getItem("quickhire_role") || "seeker";

            if (typeof window.showPage === "function") {
                window.showPage(
                    role === "owner"
                        ? "page-owner-dashboard"
                        : "page-user-dashboard"
                );
            }

            console.log("Logged in:", session.user.email);
        }
    }
);
