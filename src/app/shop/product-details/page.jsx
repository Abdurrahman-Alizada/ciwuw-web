"use client";
import React, { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Link from "next/link";
import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";
import {
  IoChevronBack,
  IoCheckmark,
  IoHeart,
  IoCartOutline,
} from "react-icons/io5";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import {
  FreeMode,
  Navigation,
  Thumbs,
  Pagination,
  Scrollbar,
  A11y,
} from "swiper/modules";
import { useRouter } from "next/navigation";

import productImage from "@/assets/Images/womenImage.png";
import sizeChartImage from "@/assets/Images/chartSize (2).png";
import sizeChatTable from "@/assets/Images/sizeChartTable.png";
import StarRating from "@/components/starRating/starRating";
import { getContrastTextColor, getItemFromSessionStorage } from "@/lib/utils";

import RelatedProducts from "@/components/relatedProducts/relatedProducts";
import Layout from "@/components/layout/layout";
import { connect } from "react-redux";
import { cartActions } from "@/lib/redux/actions";

const ProductDetails = ({ addItemToCart }) => {
  const router = useRouter();

  let selectedProduct = null;
  useEffect(() => {
    selectedProduct = JSON.parse(getItemFromSessionStorage("productDetail"));
  }, []);

  const pageRef = useRef();
  const [showIcons, setShowIcons] = useState(false);
  const [productDetail, setProductDetail] = useState({
    size: selectedProduct?.sizes[0] || "",
    color: selectedProduct?.colors[0] || "",
    quantity: 1,
    favourite: false,
  });
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const handleChange = (name, value) => {
    setProductDetail({
      ...productDetail,
      [name]: value,
    });
  };

  const handleMouseMoment = (value) => {
    setShowIcons(value);
  };

  // Function to add an item to the shopping cart
  const addItem = () => {
    addItemToCart({
      ...productDetail,
      uId: uuidv4(),
      _id: selectedProduct?._id,
      price: selectedProduct.price,
      name: selectedProduct.productName,
    });
    router.push("/shop/product-details/cart");
  };

  const handleOnProductClick = () => {
    window.location.reload();
  };

  const array = [1, 2, 3, 4, 5, 6];

  return (
    <Layout>
      <Container>
        <div className="md:flex justify-between pb-5">
          <div className="flex items-center">
            <div className="px-3 py-1 bg-white rounded-full">
              <Link href="/shop" scroll>
                <IoChevronBack size={30} />
              </Link>
            </div>
            <h3 className="mb-0 px-2 font-semibold md:text-3xl text-xl">
              PRODUCT DETAIL
            </h3>
          </div>
          <div className="text-end d-none">
            <Link href="/" className="text-decoration-none">
              Home
            </Link>{" "}
            &gt;
            <Link href="/shop" className="text-decoration-none">
              Shop
            </Link>{" "}
            &gt;
            <span className="">Product Detail</span>
          </div>
        </div>
        <Row className="gap-3 mx-0 h-fit" ref={pageRef}>
          <Col
            md={6}
            xs={12}
            className="px-0 space-y-5"
            onMouseEnter={() => handleMouseMoment(true)}
            onMouseLeave={() => handleMouseMoment(false)}
          >
            <div className="relative">
              <Swiper
                effect="fade"
                style={{
                  "--swiper-navigation-color": "white",
                  "--swiper-pagination-color": "white",
                  "--swiper-navigation-size": "44px",
                  "--swiper-navigation-top-offset": "50%",
                  "--swiper-navigation-sides-offset": "10px",
                }}
                spaceBetween={20}
                slidesPerView={1}
                className="rounded"
                watchSlidesProgress
                navigation
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[
                  FreeMode,
                  Navigation,
                  Thumbs,
                  Pagination,
                  Scrollbar,
                  A11y,
                ]}
              >
                {array.map(() => (
                  <SwiperSlide>
                    <Image
                      width={700}
                      height="auto"
                      priority={false}
                      src={productImage}
                      alt="product image"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              {showIcons && (
                <div className="absolute top-0 right-0 space-y-2 p-1 transition-all z-10">
                  <div className="p-3 bg-gray-400 rounded cursor-pointer hover:scale-105">
                    <IoHeart
                      size={30}
                      color={productDetail.favourite ? "red" : "white"}
                      onClick={() =>
                        handleChange("favourite", !productDetail.favourite)
                      }
                    />
                  </div>
                </div>
              )}
            </div>
            <div>
              <Swiper
                spaceBetween={10}
                slidesPerView={4}
                className="rounded"
                style={{
                  "--swiper-navigation-color": "white",
                  "--swiper-pagination-color": "white",
                  "--swiper-navigation-size": "44px",
                  "--swiper-navigation-top-offset": "50%",
                  "--swiper-navigation-sides-offset": "10px",
                }}
                onSwiper={setThumbsSwiper}
                freeMode={true}
                navigation
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
                watchSlidesProgress={true}
                modules={[
                  FreeMode,
                  Navigation,
                  Thumbs,
                  Pagination,
                  Scrollbar,
                  A11y,
                ]}
              >
                {array.map(() => (
                  <SwiperSlide className="rounded cursor-pointer">
                    <Image
                      src={productImage}
                      width={150}
                      height="auto"
                      alt="product image rounded"
                      priority={false}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </Col>
          <Col
            md={5}
            xs={12}
            className="px-0 ms-auto flex flex-col justify-between"
          >
            <div>
              <h4 className="mb-0 font-semibold md:pb-5 pb-3 text-2xl">
                {selectedProduct?.productName}
              </h4>
              {selectedProduct?.rating && <StarRating rating={3} />}
              <h5 className="mb-0 font-semibold md:py-5 py-3 text-gray-500">
                OVERVIEW
              </h5>
              <p className="text-gray-600 fw-medium">
                {selectedProduct?.longDescription}
              </p>
              <h5 className="mb-0 font-semibold md:py-5 py-3 text-gray-500">
                SIZE
              </h5>
              <div className="flex items-center flex-wrap">
                {selectedProduct?.sizes.map((size) => (
                  <div
                    className="flex items-center justify-center pe-3 pb-3"
                    key={size}
                  >
                    <button
                      htmlFor="sizes"
                      className={`${
                        productDetail?.size === size
                          ? "bg-[#29D30A] text-white"
                          : "bg-white"
                      } w-20 h-20 rounded font-semibold hover:scale-105`}
                      onClick={() => handleChange("size", size)}
                    >
                      {size}
                    </button>
                  </div>
                ))}
              </div>
              <h5 className="mb-0 font-semibold md:py-5 py-3 text-gray-500">
                COLOR
              </h5>
              <div className="flex items-center flex-wrap">
                {selectedProduct?.colors.map((color) => (
                  <div
                    className="flex items-center justify-center pe-3 pb-3"
                    key={color}
                  >
                    <button
                      className={`w-20 h-20 rounded font-semibold flex items-center justify-center hover:scale-105 ${getContrastTextColor(
                        color
                      )}`}
                      style={{ backgroundColor: color }}
                      onClick={() => handleChange("color", color)}
                    >
                      {productDetail?.color === color && (
                        <IoCheckmark size={30} />
                      )}
                    </button>
                  </div>
                ))}
              </div>

              <h2 className="py-4 font-extrabold text-5xl">
                ${selectedProduct?.price}
              </h2>
              <div className="flex bg-white items-center w-1/4 justify-between rounded-lg">
                <button
                  className="bg-gray-400 text-white font-bolde py-1 px-2 rounded-s"
                  onClick={() => {
                    handleChange("quantity", productDetail.quantity - 1);
                  }}
                  disabled={productDetail.quantity === 1}
                >
                  -
                </button>
                <div>{productDetail.quantity}</div>
                <button
                  className="bg-black text-white font-bold py-1 px-2 rounded-e"
                  onClick={() => {
                    handleChange("quantity", productDetail.quantity + 1);
                  }}
                >
                  +
                </button>
              </div>
              <div className="py-4 text-lg">
                Stock : {selectedProduct?.stock}
              </div>
            </div>
            <div className="flex items-bottom md:py-auto py-3">
              <button
                className="border-3 green-border-color green-text-color bg-white flex items-center justify-center w-3/4 h-16 rounded font-bold"
                onClick={addItem}
              >
                <IoCartOutline size={30} className="me-3" /> ADD TO CART
              </button>
            </div>
          </Col>
        </Row>

        {/* Details Description */}
        <h3 className="mb-0 py-4 font-semibold text-3xl">DETAIL DESCRIPTION</h3>
        <p className="py-2 mb-0">
          Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil
          impedit quo minus id quod maxime placeat facere possimus, omnis amet
          voluptas assumenda est, omnis dolor repellendus quis nostrum. <br />
          <br /> Temporibus autem quibusdam et aut officiis debitis aut rerum
          dolorem necessitatibus saepe eveniet ut et neque porro quisquam est,
          qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
          sed quia non numquam eius modi tempora incidunt ut labore et dolore
          magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis
          nostrum exercitationem ullam corporis suscipit laboriosam, ut aliquid
          ex ea commodi consequatur.
        </p>
        <Image
          width={350}
          height="auto"
          alt="size chart"
          property={false}
          src={sizeChartImage}
          className="mx-auto my-2"
        />
        <Image
          width={650}
          height="auto"
          alt="size chart"
          property={false}
          src={sizeChatTable}
          className="mx-auto py-2"
        />

        {/* Return policy */}
        <h3 className="mb-0 py-4 font-semibold text-3xl">RETURN POLICY</h3>
        <p className="py-2 mb-0">
          Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil
          impedit quo minus id quod maxime placeat facere possimus, omnis amet
          voluptas assumenda est, omnis dolor repellendus quis nostrum. <br />
          <br /> Temporibus autem quibusdam et aut officiis debitis aut rerum
          dolorem necessitatibus saepe eveniet ut et neque porro quisquam est,
          qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
          sed quia non numquam eius modi tempora incidunt ut labore et dolore
          magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis
          nostrum exercitationem ullam corporis suscipit laboriosam, ut aliquid
          ex ea commodi consequatur.
        </p>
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

const mapDispatchToProps = (dispatch) => ({
  addItemToCart: (item) => dispatch(cartActions.addItemToCart(item)),
  getAllCartItems: () => dispatch(cartActions.getAllCartItems()),
});

export default connect(null, mapDispatchToProps)(ProductDetails);
