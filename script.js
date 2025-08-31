const jokeContainer = document.getElementById("joke");
const btn = document.getElementById("btn");
const url = "https://v2.jokeapi.dev/joke/Any?amount=10";

let getJoke = () => {
  jokeContainer.classList.remove("fade");
  fetch(url)
    .then((data) => data.json())
    .then((item) => {
      jokeContainer.textContent = `${item.joke}`; // ✅ fixed
      jokeContainer.classList.add("fade");
    })
    .catch(() => {
      jokeContainer.textContent = "Oops! Couldn't fetch a joke 😅";
    });
};

btn.addEventListener("click", getJoke);
getJoke();
