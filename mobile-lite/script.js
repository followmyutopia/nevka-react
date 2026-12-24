// Functions and variables shared between pages.
const API_URL = "https://nevka.selooslino.ru/api";
const API_KEY = "qonxod-Kicmad-4puvhy";

let token = localStorage.getItem("token");
let loggedUser = localStorage.getItem("loggedUser");

const logout = () => {
    localStorage.clear();
    window.location.href = "index.html";
};

const getUserData = async (id) => {
    const formData = new FormData();
    formData.append("id", id);
    formData.append("token", token);
    formData.append("api-key", API_KEY);

    const response = await fetch(API_URL + "/getUserData.php", {
        method: "POST",
        body: formData
    });
    return await response.json();
};
