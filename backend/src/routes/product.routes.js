const express = require("express");
const upload = require("../../middleware/multer");
const authRequired = require("../../middleware/auth");
const { uploadImage } = require("../controllers/imageUploadController");
const {
    createProduct, getProducts, getCategoryCounts, getMyProducts, getProductById,
} = require("../controllers/product.controller");

const router = express.Router();

router.get("/category-counts", getCategoryCounts);
router.get("/", getProducts);
router.get("/mine", authRequired, getMyProducts);   // must stay above "/:id"
router.post("/", authRequired, createProduct);
router.post("/upload-image", authRequired, upload.single("image"), uploadImage);
router.get("/:id", getProductById);

module.exports = router;