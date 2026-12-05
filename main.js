let util = document.querySelector("#util");
let filename = "latestbm.js";



fetch(filename)
    .then(response => response.text())
    .then((text) => {
        util.href = text;
    })
