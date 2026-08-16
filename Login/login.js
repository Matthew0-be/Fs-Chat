   // Import the functions you need from the SDKs you need
    import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

    import { getAuth, signInWithPopup, GoogleAuthProvider} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

    // Your web app's Firebase configuration
    const firebaseConfig = {
        apiKey: "AIzaSyBSJG5z3tg1UsTXG6A5Zjc5FiFM0KtiHr8",
        authDomain: "fs-chat-app-4be2f.firebaseapp.com",
        projectId: "fs-chat-app-4be2f",
        storageBucket: "fs-chat-app-4be2f.firebasestorage.app",
        messagingSenderId: "529177902047",
        appId: "1:529177902047:web:a1d235decb1e281e87626a"
    };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const googleLogin = document.getElementById("googleLogin");


googleLogin.addEventListener("click", () => {

    signInWithPopup(auth, googleProvider)

    .then((result) => {

        const user = result.user;

        console.log(user);

        window.location.href = "/Dashboard/dashboard.html";

    })

    .catch((error) => {

        console.log(error.message);

    });

});