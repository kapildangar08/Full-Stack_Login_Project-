var app = require("./server");
const PORT = process.env.PORT || 4000;

app.listen(PORT, "0.0.0.0", function() {
    console.log(`Server is running on Port: ${PORT}`);
});
