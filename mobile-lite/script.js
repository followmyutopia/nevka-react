// functions and variables which are shared between at least 2 pages are stored here
// functions and variables which are used only in one page are kept in that page file

let token = localStorage.getItem("token");
let loggedUser = localStorage.getItem("loggedUser");

let logout = () => {
    localStorage.clear();
    window.location.href = "index.html";
}

let getUserData = async (id) => {
    // implement later
}