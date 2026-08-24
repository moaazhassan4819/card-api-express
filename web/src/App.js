import { useEffect, useState } from "react";
import { useFormik } from "formik";
import axios from "axios";
import "./App.css";

function App() {

  const baseUrl = process.env.REACT_APP_API_URL || "/api";

  const [allProducts, setAllProducts] = useState([]);
  const [editingProductId, setEditingProductId] = useState(null);


  // ==================== GET ALL PRODUCTS ====================
  const getAllProducts = async () => {
    try {
      const apiRes = await axios.get(`${baseUrl}/products`);

      console.log("GET Products:", apiRes.data);

      setAllProducts(apiRes.data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };


  // ==================== GET PRODUCTS ON PAGE LOAD ====================
  useEffect(() => {
    getAllProducts();
  }, []);


  // ==================== DELETE PRODUCT ====================
  const deleteProduct = async (productId) => {
    try {

      const apiRes = await axios.delete(
        `${baseUrl}/product/${productId}`
      );

      console.log("DELETE:", apiRes.data);

      setAllProducts((products) =>
        products.filter(
          (product) => product.id !== productId
        )
      );

    } catch (error) {
      console.log("Error:", error);
    }
  };


  // ==================== FORMIK ====================
  const formik = useFormik({

    initialValues: {
      productImage: "",
      title: "",
      price: 0,
      description: "",
    },

    onSubmit: async (values) => {

      try {

        const product = {
          title: values.title,
          price: values.price,
          description: values.description,
          image: values.productImage
        };


        // ==================== EDIT PRODUCT ====================
        if (editingProductId) {

          const apiRes = await axios.put(
            `${baseUrl}/product/${editingProductId}`,
            product
          );

          console.log("UPDATE:", apiRes.data);

          setEditingProductId(null);

        }

        // ==================== ADD PRODUCT ====================
        else {

          const apiRes = await axios.post(
            `${baseUrl}/product`,
            product
          );

          console.log("ADD:", apiRes.data);
        }


        // Reset form
        formik.resetForm();

        // Refresh products
        getAllProducts();

      } catch (error) {

        console.log("Error:", error);

      }
    }
  });


  return (
    <div className="App">

      <h1 className="page-title">
        Product Manager
      </h1>


      {/* ==================== FORM ==================== */}

      <form onSubmit={formik.handleSubmit}>

        <h2>
          {editingProductId
            ? "Edit Product"
            : "Add Product"}
        </h2>


        {/* IMAGE */}

        <label>
          Image URL:

          <input
            type="url"
            placeholder="https://example.com/1.png"
            name="productImage"
            onChange={formik.handleChange}
            value={formik.values.productImage}
          />

        </label>

        <br />


        {/* TITLE */}

        <label>
          Title:

          <input
            type="text"
            placeholder="Mobile"
            name="title"
            onChange={formik.handleChange}
            value={formik.values.title}
          />

        </label>

        <br />


        {/* PRICE */}

        <label>
          Price:

          <input
            type="number"
            placeholder="5000"
            name="price"
            onChange={formik.handleChange}
            value={formik.values.price}
          />

        </label>

        <br />


        {/* DESCRIPTION */}

        <label>
          Description:

          <textarea
            name="description"
            onChange={formik.handleChange}
            value={formik.values.description}
          ></textarea>

        </label>

        <br />


        {/* FORM BUTTONS */}

        <div className="form-actions">

          <button type="submit">

            {editingProductId
              ? "Update Product"
              : "Add Product"}

          </button>


          {editingProductId && (

            <button
              type="button"
              className="cancel-button"
              onClick={() => {

                setEditingProductId(null);

                formik.resetForm();

              }}
            >
              Cancel
            </button>

          )}

        </div>

      </form>


      {/* ==================== PRODUCTS ==================== */}

      <div className="products-grid">

        {allProducts.map((eachProduct) => (

          <div
            className="product-card"
            key={eachProduct.id}
          >

            <img
              src={eachProduct.image}
              alt={eachProduct.title}
            />


            <h3>
              {eachProduct.title}
            </h3>


            <h4>
              Rs. {eachProduct.price}
            </h4>


            <p>
              {eachProduct.description}
            </p>


            {/* ==================== ACTION BUTTONS ==================== */}

            <div className="card-actions">

              {/* EDIT */}

              <button
                type="button"
                className="edit-button"
                onClick={() => {

                  setEditingProductId(eachProduct.id);

                  formik.setValues({

                    productImage: eachProduct.image,

                    title: eachProduct.title,

                    price: eachProduct.price,

                    description: eachProduct.description

                  });

                  window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                  });

                }}
              >
                Edit
              </button>


              {/* DELETE */}

              <button
                type="button"
                className="delete-button"
                onClick={() =>
                  deleteProduct(eachProduct.id)
                }
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;
