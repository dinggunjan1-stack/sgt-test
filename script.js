fetch("https://v6.exchangerate-api.com/v6/pair/USD/INR").then((response) => {
    console.log("User data was fetched!!!");
    response.json().then((value) => {
        console.log(value);
    });
});


