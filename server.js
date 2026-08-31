import express from "express";
import cors from "cors";
import path from "path";

const app = express();
const PORT = 5000;

let products = []; // TODO: Replace with Database

app.use(cors());
app.use(express.json());

// const apiRouter = express.Router();

// ==================== GET ALL PRODUCTS ====================
app.get("/api/products", (req, res) => {
    res.send({
        status: "success",
        products
    });
});


// ==================== ADD PRODUCT ====================
app.post("/api/product", (req, res) => {
    const productBody = req.body;

    if (
        !productBody?.title ||
        !productBody?.price ||
        !productBody?.description ||
        !productBody?.image
    ) {
        res.status(400).send({
            status: "error",
            message: "Required Parameter Missing"
        });
        return;
    }

    const newProduct = {
        id: new Date().getTime(),
        title: productBody.title,
        price: productBody.price,
        description: productBody.description,
        image: productBody.image
    };

    products.push(newProduct);

    console.log("Product Added:", newProduct);

    res.status(201).send({
        status: "success",
        message: "Product Added Successfully",
        product: newProduct
    });
});


// ==================== UPDATE PRODUCT ====================
app.put("/api/product/:id", (req, res) => {
    const productId = req.params.id;

    let targetedProductId = null;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id == productId) {
            targetedProductId = i;
            break;
        }
    }

    if (targetedProductId === null) {
        res.status(404).send({
            status: "error",
            message: `Product Not Found with id ${productId}`
        });
        return;
    }

    const productBody = req.body;

    if (
        !productBody?.title ||
        !productBody?.price ||
        !productBody?.description ||
        !productBody?.image
    ) {
        res.status(400).send({
            status: "error",
            message: "Required Parameter Missing"
        });
        return;
    }

    // Update product
    products[targetedProductId].title = productBody.title;
    products[targetedProductId].price = productBody.price;
    products[targetedProductId].description = productBody.description;
    products[targetedProductId].image = productBody.image;

    console.log("Product Updated:", products[targetedProductId]);

    res.status(200).send({
        status: "success",
        message: "Product Updated Successfully",
        product: products[targetedProductId]
    });
});


// ==================== DELETE PRODUCT ====================
app.delete("/api/product/:id", (req, res) => {
    const productId = req.params.id;

    const productExists = products.some(
        (eachProduct) => eachProduct.id == productId
    );

    if (!productExists) {
        res.status(404).send({
            status: "error",
            message: `Product Not Found with id ${productId}`
        });
        return;
    }

    products = products.filter(
        (eachProduct) => eachProduct.id != productId
    );

    res.status(200).send({
        status: "success",
        message: "Product Deleted Successfully"
    });
});

// app.use("/api", apiRouter);

// ==================== STATIC REACT BUILD ====================
const __dirname = path.resolve(); //C:\Users\Moaaz\Desktop\card-api
const __frontend = path.join(__dirname, "./web/build");

//app.use("/", express.static(__frontend));
//app.use("/*splat", express.static(__frontend));


// ==================== SERVER ====================
app.listen(PORT, () => {
    console.log(`App is Running On Port ${PORT}`);
});
