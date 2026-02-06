import express from "express";
import dotenv from "dotenv";
import salutationsRoutes from "./salutations.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use("/api/salutations", salutationsRoutes);

// Route d'accueil
app.get("/api", (req, res) => {
    res.json({ message: "Bienvenue sur l'API Hello World" });
});

app.listen(PORT, () => {
    console.log(` Serveur démarré sur http://localhost:${PORT}`);
});
