const app = require('./app'); 
const PORT = 3002;

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});