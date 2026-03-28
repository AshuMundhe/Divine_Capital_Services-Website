const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.use(express.urlencoded({ extended: true }));           /*Allow to read form data*/

// Home Route
app.get("/", (req, res) => {

    const services = [
        {
            title: "Investment Planning",
            desc: "Strategic planning to maximize your returns."
        },
        {
            title: "Wealth Management",
            desc: "Secure and grow your financial assets."
        },
        {
            title: "Financial Consulting",
            desc: "Expert advice for smarter decisions."
        }
    ];

    res.render("index", { services });
});

/*Cards Routes*/
app.get("/investment", (req, res) => {
    res.render("investment");
});

app.get("/wealth", (req, res) => {
    res.render("wealth");
});

app.get("/consulting", (req, res) => {
    res.render("consulting");
});


// Contact Form Route
app.post("/contact", (req, res) => {
    const { name, email } = req.body;

    console.log("New Contact:");
    console.log("Name:", name);
    console.log("Email:", email);

    res.redirect("/?success=true");
});



const fs = require('fs');

app.post('/contact', (req, res) => {
    const { name, email } = req.body;

    let data = JSON.parse(fs.readFileSync('contacts.json'));
    data.push({ name, email });

    fs.writeFileSync('contacts.json', JSON.stringify(data, null, 2));
    res.redirect('/?success=true');

});






app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});