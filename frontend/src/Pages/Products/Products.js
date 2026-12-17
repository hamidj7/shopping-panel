import { useEffect, useState } from "react";
import "./Products.css";
import DeleteModal from "../../Components/DeleteModal/DeleteModal";
import { AiOutlineDollarCircle } from "react-icons/ai";
import EditModal from "../../Components/EditModal/EditModal";
import Errorbox from "../../Components/Errorbox/Errorbox";
import Swal from "sweetalert2";

function Products() {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [productId, setProductId] = useState(null);
  const [titleProductEdit, setTitleProductEdit] = useState("");
  const [priceProductEdit, setPriceProductEdit] = useState("");
  const [countProductEdit, setCountProductEdit] = useState("");

  useEffect(() => {
    getAllProductsAPI();
  }, []);

  const getAllProductsAPI = () => {
    fetch("http://localhost:8000/api/products/all")
      .then((res) => res.json())
      .then((products) => setAllProducts(products));
  };

  const deleteModalAcceptAction = () => {
    console.log("product is deleted", productId);
    fetch(`http://localhost:8000/api/products/delete/${productId}`, {
      method: "DELETE",
    })
      .then((res) => res)
      .then((result) => {
        setShowDeleteModal(false);
        Swal.fire({
          icon: "error",
          title: "حذف",
          text: "محصول با موفقیت حذف شد",
        });
        getAllProductsAPI();
      });
  };

  const deleteModalRejectAction = () => {
    setShowDeleteModal(false);
  };

  const updateModalAcceptAction = (e) => {
    e.preventDefault();
    fetch(`http://localhost:8000/api/products/update/${productId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: titleProductEdit,
        price: priceProductEdit,
        count: countProductEdit,
      }),
    })
      .then((res) => res)
      .then((result) => {
        setShowEditModal(false);
        getAllProductsAPI();
      });
    console.log("محصول ویرایش شد");
  };

  return (
    <>
      {allProducts.length ? (
        <table className="table products-table">
          <thead>
            <tr className="products-table-heading-tr">
              <th scope="col">عکس</th>
              <th scope="col">اسم</th>
              <th scope="col">قیمت</th>
              <th scope="col">موجودی</th>
            </tr>
          </thead>
          <tbody>
            {allProducts.map((item) => (
              <tr key={item.id} className="product-table-body-tr">
                <td>
                  <img
                    src={`${item.img}`}
                    alt="img"
                    className="products-table-img"
                  />
                </td>
                <td>{item.title}</td>
                <td>تومان {item.price} </td>
                <td>{item.count}</td>
                <td className="products-table-group-btn">
                  <button
                    className="products-table-btn"
                    onClick={() => {
                      setShowDeleteModal(true);
                      setProductId(item.id);
                    }}
                  >
                    حذف
                  </button>
                  <button
                    className="products-table-btn"
                    onClick={() => {
                      setShowEditModal(true);
                      setTitleProductEdit(item.title);
                      setPriceProductEdit(item.price);
                      setProductId(item.id);
                      setCountProductEdit(item.count);
                    }}
                  >
                    ویرایش
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <Errorbox msg={"هیج محصولی وجود ندارد"} />
      )}

      {showDeleteModal && (
        <DeleteModal
          acceptAction={deleteModalAcceptAction}
          rejectAction={deleteModalRejectAction}
        />
      )}

      {showEditModal && (
        <EditModal
          onClose={() => setShowEditModal(false)}
          onSubmit={(e) => updateModalAcceptAction(e)}
        >
          <div className="edit-products-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="text"
              className="edit-products-input"
              placeholder="عنوان جدید را وارد کنید"
              value={titleProductEdit}
              onChange={(e) => setTitleProductEdit(e.target.value)}
            />
          </div>
          <div className="edit-products-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="number"
              step={1500}
              className="edit-products-input"
              placeholder="قیمت جدید را وارد کنید"
              value={priceProductEdit}
              onChange={(e) => setPriceProductEdit(e.target.value)}
            />
          </div>
          <div className="edit-products-form-group">
            <span>
              <AiOutlineDollarCircle />
            </span>
            <input
              type="number"
              step={5}
              className="edit-products-input"
              placeholder="موجودی جدید را وارد کنید"
              value={countProductEdit}
              onChange={(e) => setCountProductEdit(e.target.value)}
            />
          </div>
        </EditModal>
      )}
    </>
  );
}

export default Products;
