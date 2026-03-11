"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { connect } from "react-redux";
import { IoChevronBack } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import { useRouter } from "next/navigation";
import { cartActions, productsActions } from "@/lib/redux/actions";
import { Col, Container, Form, Row } from "react-bootstrap";
import Layout from "@/components/layout/layout";
import { getItemFromSessionStorage } from "@/lib/utils";
import womenImage from "@/assets/Images/womenCol1.png";
import RelatedProducts from "@/components/relatedProducts/relatedProducts";
import DataTable from "@/components/table/dataTable";

const getTotalAmount = (data) => {
  return data
    .reduce((total, item) => total + item.quantity * item.price, 0)
    .toFixed(2);
};

const Cart = ({
  user,
  cartReducer: { cartItems, selectedCartItems },
  updateCartItems,
  deleteCartItem,
  getAllCartItems,
  setSelectedCartItems,
}) => {
  const columns = [
    {
      accessorKey: "productName",
      header: <span className="w-100 text-center">PRODUCT NAME</span>,
      cell: ({ row: { original } }) => {
        return (
          <div className="flex items-center">
            <Form.Check
              className="me-2"
              checked={selectedItems.some((i) => i.uId === original.uId)}
              onChange={(e) => handleItemCheckBox(e.target.checked, original)}
            />
            <Row className="py-2">
              <Col xs={5} className="flex justify-end items-center">
                <img
                  src={womenImage.src}
                  alt="Product"
                  className="w-14 h-14 rounded"
                  width={100}
                  height={100}
                />
              </Col>
              <Col xs={6} className="text-start px-0">
                <div>
                  <p className="m-0">{original.name}</p>
                  <p className="m-0">
                    <strong>Color:</strong> {original.color}
                  </p>
                  <p className="m-0">
                    <strong>Size:</strong> {original.size}
                  </p>
                </div>
              </Col>
            </Row>
          </div>
        );
      },
      minWidth: 400,
    },
    {
      accessorKey: "price",
      header: "PRICE",
      cell: ({ row: { original } }) => {
        return <>${original.price}</>;
      },
      size: 100,
    },
    {
      accessorKey: "quantity",
      header: "QTY",
      cell: ({ row: { original } }) => {
        return (
          <div className="flex bg-white items-center justify-start border-1 w-fit rounded p-0 m-0">
            <button
              onClick={() => decreaseQuantity(original.uId, original.quantity)}
              className="px-2 py-1 bg-slate-300 rounded-s"
              disabled={original.quantity === 1}
            >
              -
            </button>
            <span className="px-3">{original.quantity}</span>
            <button
              onClick={() => increaseQuantity(original.uId, original.quantity)}
              className="px-2 py-1 bg-black text-white rounded-e"
            >
              +
            </button>
          </div>
        );
      },
      size: 100,
    },
    {
      accessorKey: "total",
      header: "TOTAL",
      cell: ({ row }) => {
        const price = row.getValue("price");
        const quantity = row.getValue("quantity");
        return <span>${(price * quantity).toFixed(2)}</span>;
      },
      size: 100,
    },
    {
      accessorKey: "action",
      header: "ACTION",
      cell: ({ row: { original } }) => {
        return (
          <button onClick={() => removeItemFromCart(original)}>
            <MdDelete size={25} color="#29D30A" />
          </button>
        );
      },
      size: 100,
    },
  ];

  const router = useRouter();
  const [selectedItems, setSelectedItems] = useState([]);

  let selectedProduct = [];
  useEffect(() => {
    selectedProduct = JSON.parse(getItemFromSessionStorage("productDetail"));
  }, []);

  const removeItemFromCart = (item) => {
    useEffect(() => {
      deleteCartItem(item);
    });
    setSelectedItems((prevItems) =>
      prevItems.filter((i) => i.uId !== item.uId)
    );
  };

  const handleItemCheckBox = (isChecked, item) => {
    if (isChecked) {
      setSelectedItems((prevItems) => [...prevItems, item]);
    } else {
      setSelectedItems((prevItems) =>
        prevItems.filter((i) => i.uId !== item.uId)
      );
    }
  };

  const increaseQuantity = (itemId, quantity) => {
    setSelectedItems([]);
    useEffect(() => {
      updateCartItems(itemId, quantity + 1);
    });
  };

  const decreaseQuantity = (itemId, quantity) => {
    setSelectedItems([]);
    useEffect(() => {
      if (quantity > 1) {
        updateCartItems(itemId, quantity - 1);
      }
    });
  };

  const handleClickCheckOut = () => {
    useEffect(() => {
      setSelectedCartItems(selectedItems);
    });
    router.push("/shop/product-details/cart/checkout");

    // const data = {
    //   userId:
    //   items: selectedItems.map((item) => {
    //     return {
    //       id: item.id,
    //       quantity: item.quantity,
    //       priceInCents
    //     };
    //   }),
    // };
    // createCheckOutSession(data);
  };

  useEffect(() => {
    getAllCartItems();
  }, [getAllCartItems]);

  return (
    <Layout>
      <Container>
        <div className="md:flex justify-start pb-5">
          <div className="flex items-center">
            <Link href="/shop/product-details">
              <div className="px-3 py-1 bg-white rounded-full text-black">
                <IoChevronBack size={30} />
              </div>
            </Link>
            <h3 className="mb-0 px-3 font-semibold md:text-3xl text-xl">
              YOUR CART
            </h3>
          </div>
        </div>
        <div>
          <DataTable columns={columns} data={cartItems} />
          <Row className="bg-[#E2E2E2] h-16 rounded-b-lg flex items-center justify-center text-black px-0 mx-0 font-semibold">
            <Col xs={4} md={8}></Col>
            <Col xs={2} className="text-lg font-semibold">
              Total:
            </Col>
            <Col xs={2} className="text-lg font-semibold">
              ${getTotalAmount(cartItems)}
            </Col>
          </Row>
        </div>

        <div className="flex justify-end items-center pt-5 space-x-2">
          <button
            className="md:w-1/5 w-3/6 h-16 rounded border-2 green-border-color green-text-color bg-white font-bold"
            onClick={() => {
              router.push("/shop");
            }}
          >
            CONTINUE SHOPPING
          </button>
          <button
            className="md:w-1/5 w-3/6 h-16 green-background-color text-white rounded font-bold disabled:cursor-not-allowed"
            onClick={handleClickCheckOut}
            disabled={!selectedItems.length}
          >
            CHECK OUT
          </button>
        </div>
      </Container>
      <RelatedProducts
        selectedProductId={selectedProduct?._id || selectedProduct.id}
        categoryId={
          selectedProduct?.categoryId._id || selectedProduct?.categoryId
        }
      />
    </Layout>
  );
};

const mapStateToProps = (state) => ({
  cartReducer: state.cartReducer,
  user: state.loginReducer.user,
});

const mapDispatchToProps = (dispatch) => ({
  getAllCartItems: () => dispatch(cartActions.getAllCartItems()),
  deleteCartItem: (item) => dispatch(cartActions.deleteCartItem(item)),
  updateCartItems: (id, value) =>
    dispatch(cartActions.updateCartItems(id, value)),
  createCheckOutSession: (data) =>
    dispatch(productsActions.createCheckOutSession(data)),
  setSelectedCartItems: (data) => dispatch(cartActions.selectedCartItems(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Cart);
