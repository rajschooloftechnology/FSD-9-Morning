async function getNewJoke() {
  try {
    const response = await fetch(
      "https://v.jokeapi.dev/joke/Any?blacklistFlags=racist,sexist,explicit&type=twopart",
    );

    const data = await response.json();

    //   console.log(data);

    //   console.log(data.setup);
    //   console.log(data.delivery);

    document.getElementById("setup").innerText = data.setup;
    document.getElementById("delivery").innerText = data.delivery;
  } catch (error) {
    alert("Error fetching Joke");
    console.log(error.message);
  }
}
