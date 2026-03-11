"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { IoChevronBack } from "react-icons/io5";
import { Col, Container, Form, Row } from "react-bootstrap";

import { getItemFromSessionStorage } from "@/lib/utils";
import RelatedProducts from "@/components/relatedProducts/relatedProducts";
import Layout from "@/components/layout/layout";
import { connect } from "react-redux";
import { cartActions, productsActions } from "@/lib/redux/actions";

const Checkout = ({
  user,
  deleteCartItem,
  cartReducer: { selectedCartItems },
  createCheckOutSession,
}) => {
  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  let selectedProduct = null;
  useEffect(() => {
    selectedProduct = JSON.parse(getItemFromSessionStorage("productDetail"));
  }, []);

  const router = useRouter();

  const onSubmit = (data) => {
    createCheckOutSession({
      userId: user.id,
      address: {
        address: data.shippingAddress,
        city: data.city,
        province: data.province,
        country: data.country,
      },
      items: selectedCartItems.map(
        (item) => {
          return {
            id: item._id,
            name: item.name,
            priceInCents: (item.price + 20) * 100,
            quantity: item.quantity,
          };
        },
        () => {
          selectedCartItems.map((item) => {
            deleteCartItem(item);
          });
        }
      ),
    });
    reset();
  };

  const getTotalAmount = (data) => {
    return data
      .reduce((total, item) => total + item.quantity * item.price, 0)
      .toFixed(2);
  };

  const handleOnProductClick = () => {
    window.location.reload();
  };

  return (
    <Layout>
      <Container>
        <div className="md:flex justify-start pb-5">
          <div className="flex items-center">
            <Link href="/shop/product-details/cart">
              <div className="px-3 py-1 bg-white rounded-full text-black">
                <IoChevronBack size={30} />
              </div>
            </Link>
            <h3 className="mb-0 px-2 font-semibold">CHECK OUT</h3>
          </div>
        </div>
        <Row className="space-y-3">
          <Col md={6}>
            <Form className="checkout-form" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <h6 className="font-bold pb-2">CONTACT INFORMATION</h6>
                <Form.Group className="mb-1">
                  <Form.Control
                    type="text"
                    maxLength={11}
                    placeholder="Email or Phone number"
                    {...register("contactInfo", {
                      required: true,
                      pattern: {
                        value: /^(?:[0-9]{11}|[^\s@]+@[^\s@]+\.[^\s@]+)$/,
                        message: "Please enter a valid phone number or email",
                      },
                    })}
                    isInvalid={errors.contactInfo}
                  />
                </Form.Group>
                <Form.Group>
                  <Form.Check
                    id="isNewsChecked"
                    className="custom-checkbox green-text-color"
                    label="Keep up to date on news"
                    {...register("isNewsChecked")}
                  />
                </Form.Group>
              </div>
              <div className="pt-4">
                <h6 className="font-bold pb-2">SHIPPING ADDRESS</h6>
                <Row className="g-3 mb-1">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder="First Name"
                        className=" placeholder:text-gray-200"
                        {...register("firstName", {
                          required: true,
                        })}
                        isInvalid={errors.firstName}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder="Last Name"
                        className=" placeholder:text-gray-200"
                        {...register("lastName", {
                          required: true,
                        })}
                        isInvalid={errors.lastName}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder="Shipping address"
                        className=" placeholder:text-gray-200"
                        {...register("shippingAddress", {
                          required: true,
                        })}
                        isInvalid={errors.shippingAddress}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder="City"
                        className=" placeholder:text-gray-200"
                        {...register("city", {
                          required: true,
                        })}
                        isInvalid={errors.city}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder="Province"
                        {...register("province", {
                          required: true,
                        })}
                        isInvalid={errors.province}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder="Country"
                        {...register("country", {
                          required: true,
                        })}
                        isInvalid={errors.country}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Check
                  id="saveInfo"
                  className="custom-checkbox green-text-color"
                  label="Save this information"
                  {...register("saveInfo")}
                />
              </div>
              {user?.email ? (
                <div className="mt-auto pt-4 flex justify-between gap-5">
                  <button
                    className="w-3/6 h-14 rounded border-2 green-border-color green-text-color bg-white font-bold"
                    onClick={() => {
                      router.back();
                    }}
                    type="button"
                  >
                    CANCEL
                  </button>
                  <button
                    className="w-3/6 h-14 green-background-color text-white rounded font-bold"
                    type="submit"
                  >
                    PAYMENT
                  </button>
                </div>
              ) : (
                <div className="p-2 text-center">
                  <p>Please login first and then order items</p>
                  <p>Thank You for your Co-operation</p>
                </div>
              )}
            </Form>
          </Col>

          <Col md={6} className="bg-white rounded p-4 h-auto">
            <div className="h-72 space-y-4 overflow-y-auto">
              {selectedCartItems.map((item) => (
                <div className="flex gap-4 items-center" key={item.uId}>
                  <div className="relative">
                    <Image
                      width={60}
                      height={60}
                      alt={item.name}
                      src="https://picsum.photos/id/2/200/300"
                      className="w-20 h-20 rounded"
                    />
                    <div className="bg-white rounded-full absolute items-quantity w-6 h-6 text-center green-text-color">
                      {item.quantity}
                    </div>
                  </div>
                  <div>
                    <p className="font semibold mb-0">{item.name}</p>
                    <p className="mb-0">
                      <strong>Color</strong> : {item.color}
                    </p>
                    <p className="mb-0">
                      <strong>Size</strong> : {item.size}
                    </p>
                    <p className="mb-0">
                      <strong>Price</strong> : {item.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <hr />
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <p className="mb-0 font-medium">Subtotal</p>
                  <p className="mb-0 font-bold green-text-color">
                    ${getTotalAmount(selectedCartItems)}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="mb-0 font-medium">Shipping</p>
                  <p className="mb-0 font-bold green-text-color">$20</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <h6 className="mb-0 font-bold">TOTAL</h6>
                <p className="mb-0 font-bold green-text-color">
                  ${(Number(getTotalAmount(selectedCartItems)) + 20).toFixed(2)}
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <RelatedProducts
        categoryId={
          selectedProduct?.categoryId._id || selectedProduct?.categoryId
        }
        selectedProductId={selectedProduct?._id}
        handleOnProductClick={handleOnProductClick}
      />
    </Layout>
  );
};
const mapStateToProps = (state) => ({
  cartReducer: state.cartReducer,
  user: state.loginReducer.user,
});

const mapDispatchToProps = (dispatch) => ({
  createCheckOutSession: (data, funcExecuteOnSuccess) =>
    dispatch(productsActions.createCheckOutSession(data, funcExecuteOnSuccess)),
  deleteCartItem: (item) => dispatch(cartActions.deleteCartItem(item)),
});
export default connect(mapStateToProps, mapDispatchToProps)(Checkout);
