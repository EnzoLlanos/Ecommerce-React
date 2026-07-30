import React, { useState } from "react";
import "./NewProduct.css";

const initialForm = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  image: ""
};

function NewProduct() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");
    setError("");

    const product = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      category: form.category.trim(),
      image: form.image.trim()
    };

    try {
      const response = await fetch("/api/productos/new", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
      });

      if (!response.ok) {
        throw new Error("No se pudo guardar el producto");
      }

      setForm(initialForm);
      setStatus("Producto guardado correctamente.");
    } catch (err) {
      setError("No se pudo guardar el producto. Intenta nuevamente.");
    }
  };

  return (
    <section className="new-product">
      <div className="new-product-header">
        <h1>Nuevo producto</h1>
        <p>Completa los datos para dar de alta un producto.</p>
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <label>
          Nombre
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Descripcion
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            required
          />
        </label>

        <div className="form-row">
          <label>
            Precio
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
            />
          </label>

          <label>
            Stock
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              min="0"
              step="1"
              required
            />
          </label>
        </div>

        <label>
          Categoria
          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Imagen
          <input
            type="url"
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="https://..."
            required
          />
        </label>

        {status && <p className="form-message success">{status}</p>}
        {error && <p className="form-message error">{error}</p>}

        <button type="submit">Guardar</button>
      </form>
    </section>
  );
}

export default NewProduct;
