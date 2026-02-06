const express = require("express");
const router = express.Router();
const controller = require("./salutations.controller");

router.get("/liste", controller.getListe);
router.get("/langue/:langue", controller.getParLangue);
router.post("/", controller.ajouter);

module.exports = router;
