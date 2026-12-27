fetch("https://v6.exchangerate-api.com/v6/077444681684d33c0a162dc8/pair/USD/INR").then((response) => {
    console.log("User data was fetched!!!");
    response.json().then((value) => {
        console.log(value);
    });
});



