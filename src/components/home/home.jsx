"use client";
import React, { useState, useEffect } from "react";
import {
  Card,
  Col,
  Container,
  FormControl,
  InputGroup,
  Row,
} from "react-bootstrap";
import Link from "next/link";
import ReactGA from "react-ga4";
import { FaSearch } from "react-icons/fa";

import style from "@/styles/home.module.css";
import {
  Carousel,
  CarouselItem,
  CarouselNext,
  CarouselContent,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Layout from "../layout/layout";
import StarRating from "../starRating/starRating";
import SectionTitle from "../sectionTitle/sectionTitle";

import bgVideo from "@/assets/Images/bg-gif.gif";
import logo from "@/assets/Images/pngwing.com (6).png";
import womenColImage from "@/assets/Images/womenCol1.png";
import mensColImage from "@/assets/Images/mens-col-image1.png";
import { connect } from "react-redux";
import { productsActions } from "@/lib/redux/actions";
import { homeReduxConstants } from "@/lib/constants";
import Spinner from "../spinner/spinner";
import { setItemToSessionStorage } from "@/lib/utils";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, EffectCards } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "swiper/css/effect-cards";

const newArrivalFilterArray = ["Men", "Women", "Couple", "Sale"];

const MainPage = (props) => {
  const {
    productReducer: { allProducts, newArrival },
    getAllProducts,
    getNewArrivalProducts,
    emptyProductsReducer,
  } = props;
  const [newArrivalFilter, setNewArrivalFilter] = useState(
    newArrivalFilterArray[1]
  );
  const [pagination, setPagination] = useState({ page: 1, limit: 6 });
  const [pageData, setPageData] = useState([]);

  const isLoading = (key) => {
    return props.spinnerActions.includes(key);
  };

  useEffect(() => {
    ReactGA.send({ hitType: "Home Page", page: "Home Page" });
    // getAllProducts(pagination);
  }, [pagination]);

  useEffect(() => {
    if (allProducts?.length) {
      setPageData(allProducts);
    }
  }, [allProducts]);

  useEffect(() => {
    // getNewArrivalProducts();
    // return () => {
    //   emptyProductsReducer();
    // };
  }, []);

  return (
    <>
      {isLoading(homeReduxConstants.GET_ALL_PRODUCTS) ||
        (isLoading(homeReduxConstants.NEW_ARRIVAL_PRODUCTS) && <Spinner />)}
      <Layout>
        <Container
          fluid
          className={`h-4/5 ${style.mainHeading} text-white px-0  flex items-center`}
        >
          <Container className="flex justify-content-between w-100 h-100 items-center">
            <div className="md:w-3/5">
              <h3>Welcome</h3>
              <h1 className="fw-medium py-4 my-auto text-5xl md:w-4/5">
                We Provide Anything You Need
              </h1>
              <h5 className="fw-normal pb-5">
                Find your favorite items here at the cheapest prices with big
                discounts
              </h5>

              <InputGroup>
                <FormControl type="text" placeholder="Search items" />
                <InputGroup.Text className="border-0 bg-white">
                  <button className="green-background-color p-2 rounded text-white">
                    <FaSearch />
                  </button>
                </InputGroup.Text>
              </InputGroup>
            </div>
          </Container>
        </Container>
        <div></div>
        <SectionTitle title="TRENDING" />
        <Container className="w-100  pb-5 ">
          <Swiper
            spaceBetween={30}
            pagination={{
              type: "fraction",
            }}
            navigation={true}
            modules={[Pagination, Navigation]}
            className="mySwiper"
          >
            {pageData.map((item) => (
              <SwiperSlide
                className="sm:basis-3/3 md:basis-2/3 lg:basis-1/3"
                key={item._id}
              >
                <Card className="border-grey">
                  <Card.Img
                    src={logo.src}
                    width={200}
                    height={200}
                    alt="logo"
                    className="rounded-b-none img-fluid"
                  />
                  <Card.Body>
                    {item?.rating && <StarRating rating={item.rating} />}
                    <Card.Title className="pb-4 border-bottom font-semibold">
                      {item.productName}
                    </Card.Title>
                    <Card.Text className="pt-4 pb-2">
                      {item.longDescription}
                    </Card.Text>
                  </Card.Body>
                  <Card.Footer className="border-0 pt-0 pb-4 bg-transparent flex justify-between">
                    <h3 className="green-text-color mb-0 font-semibold">
                      ${item.price}
                    </h3>
                    <Link
                      href={`/shop/product-details`}
                      className="text-blue-500 underline"
                      onClick={() => {
                        setItemToSessionStorage(
                          "productDetail",
                          JSON.stringify(item)
                        );
                      }}
                    >
                      Details
                    </Link>
                  </Card.Footer>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </Container>
        <Container>
          <Row className="g-2">
            <Col lg={6}>
              <Card className="border-0 rounded-4">
                <Card.Img variant="top" src={mensColImage.src} alt="logo" />
                <div>
                  <Card.ImgOverlay className="bg-gray-500 h-2/6 mt-auto bg-opacity-40 flex items-center rounded-4">
                    <div className="px-3 text-white">
                      <h1 className="fw-bold text-3xl">MEN</h1>
                      <h1 className="fw-bold text-3xl">COLLECTION</h1>
                    </div>
                  </Card.ImgOverlay>
                </div>
              </Card>
            </Col>
            <Col lg={6}>
              <Card className="border-0 rounded-4">
                <Card.Img variant="top" src={womenColImage.src} alt="logo" />
                <div>
                  <Card.ImgOverlay className="bg-gray-500 h-2/6 mt-auto bg-opacity-40 flex items-center rounded-4">
                    <div className="px-3 text-white">
                      <h1 className="fw-bold text-3xl">WOMEN</h1>
                      <h1 className="fw-bold text-3xl">COLLECTION</h1>
                    </div>
                  </Card.ImgOverlay>
                </div>
              </Card>
            </Col>
          </Row>
        </Container>
        <Container>
          <div className="md:flex items-center md:justify-between py-2">
            <SectionTitle title="NEW ARRIVALS" />
            <div className="flex md:justify-end justify-center md:space-x-10 space-x-5 text-center"></div>
          </div>
        </Container>
        <Container className="w-100 flex justify-content-center pb-5 ">
          <Swiper
            spaceBetween={30}
            pagination={{
              type: "fraction",
            }}
            navigation={true}
            modules={[Pagination, Navigation]}
            className="mySwiper"
          >
            {newArrival.length > 0 &&
              newArrival?.map((item) => (
                <SwiperSlide
                  className="sm:basis-3/3 md:basis-2/3 lg:basis-1/3"
                  key={item.id}
                >
                  <Card className="border-grey ">
                    <Card.Img
                      src={logo.src}
                      width={200}
                      height={200}
                      alt="logo"
                      className="rounded-b-none img-fluid"
                    />
                    <Card.Body>
                      {item?.rating && <StarRating rating={item.rating} />}
                      <Card.Title className="font-semibold">
                        {item.productName}
                      </Card.Title>
                    </Card.Body>
                    <Card.Footer className="border-0 pt-0 pb-4 bg-transparent flex justify-between">
                      <h3 className="green-text-color mb-0 font-semibold">
                        ${item.price}
                      </h3>
                      <Link
                        href={"/shop/product-details"}
                        className="text-blue-500 underline"
                        onClick={() => {
                          setItemToSessionStorage(
                            "productDetail",
                            JSON.stringify(item)
                          );
                        }}
                      >
                        Details
                      </Link>
                    </Card.Footer>
                  </Card>
                </SwiperSlide>
              ))}
          </Swiper>
        </Container>
        <Container
          fluid
          className="bg-local h-3/5 bg-no-repeat w-100 flex justify-end items-center"
          style={{
            backgroundImage: `url(${bgVideo.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="md:w-2/5 sm:w-full text-center flex-col justify-between">
            <p className="shop-now">The Latest At The Moment</p>
            <Link href="/shop" className="h3 text-white fw-light">
              Shop
            </Link>
          </div>
        </Container>
      </Layout>
    </>
  );
};

const mapStateToProps = (state) => ({
  productReducer: state.productsReducer,
  spinnerActions: state.systemReducer.spinnerActions,
});

const mapDispatchToProps = (dispatch) => ({
  getAllProducts: (params) => dispatch(productsActions.getAllProducts(params)),
  getNewArrivalProducts: () => dispatch(productsActions.newArrivalProducts()),
  emptyProductsReducer: (params) =>
    dispatch(productsActions.emptyProductsReducer()),
});

export default connect(mapStateToProps, mapDispatchToProps)(MainPage);
