import { useEffect, useState } from "react";
import { useFormik } from "formik";
import axios from "axios";
import './App.css';

function App() {

  const baseUrl = "http://localhost:5000" //http://localhost:5000

  const [allProducts, setAllProducts] = useState([])
  const [editingProductId, setEditingProductId] = useState(null)

  const getAllProducts = async () => {
    try {
      const apiRes = await axios.get(`${baseUrl}/get-all-products`);
      // console.log("apiRes", apiRes.data)
      setAllProducts(apiRes.data.products)
    } catch (error) {
      console.log("Error", error)
    }
  }

  useEffect(() => {
    getAllProducts()
  }, [])

  const deleteProduct = async (productId) => {
    try {
      await axios.delete(`${baseUrl}/delete-product/${productId}`)
      setAllProducts((products) => products.filter((product) => product.id !== productId))
    } catch (error) {
      console.log("Error", error)
    }
  }

  const formik = useFormik({
    initialValues: {
      productImage: '`',
      title: '',
      price: 0,
      description: '',
    },
    onSubmit: async (values) => {
      // console.log(values)
      try {
        const product = {
          title: values.title,
          price: values.price,
          description: values.description,
          image: values.productImage
        }
        if (editingProductId) {
          await axios.put(`${baseUrl}/edit-product/${editingProductId}`, product)
          setEditingProductId(null)
        } else {
          await axios.post(`${baseUrl}/add-product`, product)
        }
        formik.resetForm()
        getAllProducts()
      } catch (error) {
        console.log("Err", error)
      }
    }
  })

  return (
    <div className="App">

      <h1 className="page-title">Product Manager</h1>
      <form onSubmit={formik.handleSubmit}>
        <h2>{editingProductId ? "Edit Product" : "Add Product"}</h2>
        <label>
          Image Url: <input type="url" placeholder="https://example/1.png" name="productImage" onChange={formik.handleChange} value={formik.values.productImage} />
        </label>
        <br />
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
        <label>
          price:
          <input
            type="number"
            placeholder="5000"
            name="price"
            onChange={formik.handleChange}
            value={formik.values.price}
          />
        </label>
        <br />
        <label>
          Description:
          <textarea
            name="description"
            onChange={formik.handleChange}
            value={formik.values.description}
          ></textarea>
        </label>
        <br />
        <div className="form-actions">
          <button type="submit">{editingProductId ? "Update Product" : "Add Product"}</button>
          {editingProductId && <button type="button" className="cancel-button" onClick={() => {
            setEditingProductId(null)
            formik.resetForm()
          }}>Cancel</button>}
        </div>
      </form>

      <div className="products-grid">
        {allProducts.map((eachProduct) =>
          <div className="product-card" key={eachProduct.id}>
            <img src={eachProduct.image} alt={eachProduct.title} />
            <h3>{eachProduct.title}</h3>
            <h4>Rs. {eachProduct.price}</h4>
            <p>{eachProduct.description}</p>
            <div className="card-actions">
              <button type="button" className="edit-button" onClick={() => {
                setEditingProductId(eachProduct.id)
                formik.setValues({ productImage: eachProduct.image, title: eachProduct.title, price: eachProduct.price, description: eachProduct.description })
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}>Edit</button>
              <button type="button" className="delete-button" onClick={() => deleteProduct(eachProduct.id)}>Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
