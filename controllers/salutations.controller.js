const model = require("./salutations.model");

exports.getListe = async (req, res) => {
    try {
        const data = await model.getAll();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getParLangue = async (req, res) => {
    try {
        const { langue } = req.params;
        const data = await model.getByLangue(langue);
        if (data.length === 0) {
            return res.status(404).json({ message: "Aucune salutation trouvée" });
        }
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.ajouter = async (req, res) => {
    try {
        const { code_langue, langue, message } = req.body;
        if (!code_langue || !langue || !message) {
            return res.status(400).json({ message: "Données manquantes" });
        }
        const id = await model.addSalutation(code_langue, langue, message);
        res.status(201).json({ message: "Salutation ajoutée", id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
