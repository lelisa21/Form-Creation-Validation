
const apiUrl = "https://jsonplaceholder.typicode.com/users";
const dataContainer = document.getElementById("api-data");

async function fetchUserData() {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error("HTTP Request Fetching Error!");
    }
    const users = await response.json();

    dataContainer.innerHTML = "";

    const userList = document.createElement("ul");
    
    users.forEach((user) => {
      listElement = document.createElement("li");
      listElement.textContent = user.name;
      userList.appendChild(listElement);
    });

    dataContainer.append(userList);
  } catch (error) {
    dataContainer.innerHTML = "";
    console.error("Failed to load user data.");
  }
}

document.addEventListener("DOMContentLoaded", fetchUserData);
