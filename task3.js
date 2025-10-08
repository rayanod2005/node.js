const fs = require('fs');
// Create a file
fs.writeFile('welcome.txt', "Hello Node", function (err) {
    if (err) {
        return console.error(err);
    }
});
// Read the file
fs.readFile('hello.txt', function (err, data) {
    if (err) {
        return console.error(err);
    }
    console.log("Read: " + data.toString());
});