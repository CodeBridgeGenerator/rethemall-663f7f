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

import ProductPage from "../ProductPage/ProductPage";
import OrderProductPage from "../OrderProductPage/OrderProductPage";

const SingleProductSizePage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [sizeCategory, setSizeCategory] = useState([]);
const [sizeValue, setSizeValue] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("productSize")
            .get(urlParams.singleProductSizeId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"sizeCategory","sizeValue"] }})
            .then((res) => {
                set_entity(res || {});
                const sizeCategory = Array.isArray(res.sizeCategory)
            ? res.sizeCategory.map((elem) => ({ _id: elem._id, productSize: elem.productSize }))
            : res.sizeCategory
                ? [{ _id: res.sizeCategory._id, productSize: res.sizeCategory.productSize }]
                : [];
        setSizeCategory(sizeCategory);
const sizeValue = Array.isArray(res.sizeValue)
            ? res.sizeValue.map((elem) => ({ _id: elem._id, productSize: elem.productSize }))
            : res.sizeValue
                ? [{ _id: res.sizeValue._id, productSize: res.sizeValue.productSize }]
                : [];
        setSizeValue(sizeValue);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "ProductSize", type: "error", message: error.message || "Failed get productSize" });
            });
    }, [props,urlParams.singleProductSizeId]);


    const goBack = () => {
        navigate("/app/productSize");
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
                    <h3 className="m-0">Product Size</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>productSize/{urlParams.singleProductSizeId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Available Size</label><p className="m-0 ml-3" >{_entity?.availableSize}</p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Size Category</label>
                    {sizeCategory.map((elem) => (
                        <Link key={elem._id} to={`/product/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.productSize}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Size Value</label>
                    {sizeValue.map((elem) => (
                        <Link key={elem._id} to={`/product/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.productSize}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      
    <div className="col-12 mt-2">
        <TabView>
        
                    <TabPanel header="Product" leftIcon="pi pi-building-columns mr-2">
                        <ProductPage/>
                    </TabPanel>
                    

                    <TabPanel header="Order Product" leftIcon="pi pi-building-columns mr-2">
                        <OrderProductPage/>
                    </TabPanel>
                    
        </TabView>
    </div>


      <CommentsSection
        recordId={urlParams.singleProductSizeId}
        user={props.user}
        alert={props.alert}
        serviceName="productSize"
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

export default connect(mapState, mapDispatch)(SingleProductSizePage);
