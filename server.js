const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

app.post("/calc", (req, res) => {
    const { num1, num2, operation } = req.body;
    let result;

    switch(operation) {
        case "add": result = num1 + num2; break;
        case "sub": result = num1 - num2; break;
        case "mul": result = num1 * num2; break;
        case "div": 
            result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
            break;
        default:
            result = "Invalid operation";
    }

    res.json({ result });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
