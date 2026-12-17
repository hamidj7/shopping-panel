import React, { useState } from "react";
import "./AddNewProducts.css";
import Swal from "sweetalert2";
function AddNewProducts() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [count, setCount] = useState("");
  const [img, setImg] = useState("");
  const [popularity, setPopularity] = useState("");
  const [sale, setSale] = useState("");
  const [colors, setColors] = useState("");

  const addNewProduct = (e) => {
    e.preventDefault();

    fetch("http://localhost:8000/api/products/addProduct", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        price: price,
        count: count,
        img: img,
        popularity: popularity,
        sale: sale,
        colors: colors,
      }),
    })
      .then((res) => res)
      .then((data) => {
        Swal.fire({
          title: " با موفقیت محصول جدید اضافه شد ",
          icon: "success",
          draggable: true,
        });
        console.log(title, price, count, img, popularity, sale, colors);
        setTitle("");
        setPrice("");
        setCount("");
        setImg("");
        setPopularity("");
        setSale("");
        setColors("");
      });
  };

  return (
    <div className="products-main">
      <h1 className="products-title">افزودن محصول جدید</h1>
      <form action="#" className="add-products-form">
        <div className="add-products-form-wrap">
          <div className="add-products-form-group">
            <input
              type="text"
              placeholder="اسم محصول را بنویسید"
              className="add-products-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="add-products-form-group">
            <input
              type="text"
              placeholder="قیمت محصول را بنویسید"
              className="add-products-input"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div className="add-products-form-group">
            <input
              type="text"
              placeholder="موجودی محصول را بنویسید"
              className="add-products-input"
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
          </div>
          <div className="add-products-form-group">
            <input
              type="text"
              placeholder="آدرس عکس محصول را بنویسید"
              className="add-products-input"
              value={img}
              onChange={(e) => setImg(e.target.value)}
            />
          </div>
          <div className="add-products-form-group">
            <input
              type="text"
              placeholder="میزان محبوبیت محصول را بنویسید"
              className="add-products-input"
              value={popularity}
              onChange={(e) => setPopularity(e.target.value)}
            />
          </div>
          <div className="add-products-form-group">
            <input
              type="text"
              placeholder="میزان فروش محصول را بنویسید"
              className="add-products-input"
              value={sale}
              onChange={(e) => setSale(e.target.value)}
            />
          </div>
          <div className="add-products-form-group">
            <input
              type="text"
              placeholder="تعداد رنگ بندی محصول را بنویسید"
              className="add-products-input"
              value={colors}
              onChange={(e) => setColors(e.target.value)}
            />
          </div>
        </div>
        <button onClick={addNewProduct} className="add-products-button">
          ثبت محصول
        </button>
      </form>
    </div>
  );
}

export default AddNewProducts;
