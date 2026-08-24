import app from "./app.js";
import path from "path";

const PORT = Number(process.env.PORT) || 5000;


// ==================== STATIC REACT BUILD ====================
const __dirname = path.resolve();
const __frontend = path.join(__dirname, "web", "build");

app.use(express.static(__frontend));
app.get(/^(?!\/((product|products))).*/, (req, res) => {
    res.sendFile(path.join(__frontend, "index.html"));
});


// ==================== SERVER ====================
app.listen(PORT, () => {
    console.log(`App is Running On Port ${PORT}`);
});
