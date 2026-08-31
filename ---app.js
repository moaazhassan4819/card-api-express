import express from "express";
import cors from "cors";

const app = express();

let products = []; // TODO: Replace with a database for persistent storage.

const hasValidProductValues = (productBody) => (
    productBody &&
    typeof productBody.title === "string" &&
    productBody.title.trim() !== "" &&
    productBody.price !== undefined &&
    productBody.price !== null &&
    productBody.price !== "" &&
    Number.isFinite(Number(productBody.price)) &&
    typeof productBody.description === "string" &&
    productBody.description.trim() !== "" &&
    typeof productBody.image === "string" &&
    productBody.image.trim() !== ""
);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const router = express.Router();

router.get("/products", (req, res) => {
    res.send({ status: "success", products });
});

router.post("/product", (req, res) => {
    if (!hasValidProductValues(req.body)) {
        return res.status(400).send({ status: "error", message: "Required Parameter Missing" });
    }

    const product = {
        id: Date.now(),
        title: req.body.title.trim(),
        price: Number(req.body.price),
        description: req.body.description.trim(),
        image: req.body.image.trim()
    };

    products.push(product);
    return res.status(201).send({ status: "success", message: "Product Added Successfully", product });
});

router.put("/product/:id", (req, res) => {
    const productIndex = products.findIndex((product) => String(product.id) === req.params.id);

    if (productIndex === -1) {
        return res.status(404).send({ status: "error", message: `Product Not Found with id ${req.params.id}` });
    }

    if (!hasValidProductValues(req.body)) {
        return res.status(400).send({ status: "error", message: "Required Parameter Missing" });
    }

    const product = {
        id: products[productIndex].id,
        title: req.body.title.trim(),
        price: Number(req.body.price),
        description: req.body.description.trim(),
        image: req.body.image.trim()
    };

    products[productIndex] = product;
    return res.send({ status: "success", message: "Product Updated Successfully", product });
});

router.delete("/product/:id", (req, res) => {
    const productExists = products.some((product) => String(product.id) === req.params.id);

    if (!productExists) {
        return res.status(404).send({ status: "error", message: `Product Not Found with id ${req.params.id}` });
    }

    products = products.filter((product) => String(product.id) !== req.params.id);
    return res.send({ status: "success", message: "Product Deleted Successfully" });
});

app.use("/api", router);

export default app;
