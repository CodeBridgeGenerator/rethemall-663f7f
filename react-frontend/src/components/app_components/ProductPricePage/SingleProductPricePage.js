import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { classNames } from "primereact/utils";
import { Button } from "primereact/button";
import { TabView, TabPanel } from "primereact/tabview";
import { SplitButton } from "primereact/splitbutton";
import client from "../../../services/restClient";
import CommentsSection from "../../common/CommentsSection";
import ProjectLayout from "../../Layouts/ProjectLayout";

import CategoryPage from "../CategoryPage/CategoryPage";
import ProductPage from "../ProductPage/ProductPage";
import ItemsPage from "../ItemsPage/ItemsPage";
import OrderProductPage from "../OrderProductPage/OrderProductPage";
import { InputNumber } from 'primereact/inputnumber';

const SingleProductPricePage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [basePrice, setBasePrice] = useState([]);
const [discountedPrice, setDiscountedPrice] = useState([]);
const [taxPercentage, setTaxPercentage] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("productPrice")
            .get(urlParams.singleProductPriceId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"basePrice","discountedPrice","taxPercentage"] }})
            .then((res) => {
                set_entity(res || {});
                const basePrice = Array.isArray(res.basePrice)
            ? res.basePrice.map((elem) => ({ _id: elem._id, price: elem.price }))
            : res.basePrice
                ? [{ _id: res.basePrice._id, price: res.basePrice.price }]
                : [];
        setBasePrice(basePrice);
const discountedPrice = Array.isArray(res.discountedPrice)
            ? res.discountedPrice.map((elem) => ({ _id: elem._id, isSale: elem.isSale }))
            : res.discountedPrice
                ? [{ _id: res.discountedPrice._id, isSale: res.discountedPrice.isSale }]
                : [];
        setDiscountedPrice(discountedPrice);
const taxPercentage = Array.isArray(res.taxPercentage)
            ? res.taxPercentage.map((elem) => ({ _id: elem._id, subtotal: elem.subtotal }))
            : res.taxPercentage
                ? [{ _id: res.taxPercentage._id, subtotal: res.taxPercentage.subtotal }]
                : [];
        setTaxPercentage(taxPercentage);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "ProductPrice", type: "error", message: error.message || "Failed get productPrice" });
            });
    }, [props,urlParams.singleProductPriceId]);


    const goBack = () => {
        navigate("/app/productPrice");
    };

      const toggleHelpSidebar = () => {
    setHelpSidebarVisible(!isHelpSidebarVisible);
  };

  const copyPageLink = () => {
    const currentUrl = window.location.href;

    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        props.alert({
          title: "Link Copied",
          type: "success",
          message: "Page link copied to clipboard!",
        });
      })
      .catch((err) => {
        console.error("Failed to copy link: ", err);
        props.alert({
          title: "Error",
          type: "error",
          message: "Failed to copy page link.",
        });
      });
  };

    const menuItems = [
        {
            label: "Copy link",
            icon: "pi pi-copy",
            command: () => copyPageLink(),
        },
        {
            label: "Help",
            icon: "pi pi-question-circle",
            command: () => toggleHelpSidebar(),
        },
    ];

    return (
        <ProjectLayout>
        <div className="col-12 flex flex-column align-items-center">
            <div className="col-12">
                <div className="flex align-items-center justify-content-between">
                <div className="flex align-items-center">
                    <Button className="p-button-text" icon="pi pi-chevron-left" onClick={() => goBack()} />
                    <h3 className="m-0">Product Price</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>productPrice/{urlParams.singleProductPriceId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Currency</label><p className="m-0 ml-3" ><InputNumber id="currency" value={Number(_entity?.currency)} mode="currency" currency="MYR" locale="en-US"   disabled={true} /></p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Base Price</label>
                    {basePrice.map((elem) => (
                        <Link key={elem._id} to={`/product/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.price}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Discounted Price</label>
                    {discountedPrice.map((elem) => (
                        <Link key={elem._id} to={`/category/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.isSale}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Tax Percentage</label>
                    {taxPercentage.map((elem) => (
                        <Link key={elem._id} to={`/checkout/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.subtotal}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      
    <div className="col-12 mt-2">
        <TabView>
        
                    <TabPanel header="Category" leftIcon="pi pi-building-columns mr-2">
                        <CategoryPage/>
                    </TabPanel>
                    

                    <TabPanel header="Product" leftIcon="pi pi-building-columns mr-2">
                        <ProductPage/>
                    </TabPanel>
                    

                    <TabPanel header="Items" leftIcon="pi pi-building-columns mr-2">
                        <ItemsPage/>
                    </TabPanel>
                    

                    <TabPanel header="Order Product" leftIcon="pi pi-building-columns mr-2">
                        <OrderProductPage/>
                    </TabPanel>
                    
        </TabView>
    </div>


      <CommentsSection
        recordId={urlParams.singleProductPriceId}
        user={props.user}
        alert={props.alert}
        serviceName="productPrice"
      />
      <div
        id="rightsidebar"
        className={classNames("overlay-auto z-1 surface-overlay shadow-2 absolute right-0 w-20rem animation-duration-150 animation-ease-in-out", { "hidden" : !isHelpSidebarVisible })}
        style={{ top: "60px", height: "calc(100% - 60px)" }}
      >
        <div className="flex flex-column h-full p-4">
          <span className="text-xl font-medium text-900 mb-3">Help bar</span>
          <div className="border-2 border-dashed surface-border border-round surface-section flex-auto"></div>
        </div>
      </div>
      </div>
        </ProjectLayout>
    );
};

const mapState = (state) => {
    const { user, isLoggedIn } = state.auth;
    return { user, isLoggedIn };
};

const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(SingleProductPricePage);
