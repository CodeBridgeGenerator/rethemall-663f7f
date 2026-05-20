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

const SingleProductColorPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [colorName, setColorName] = useState([]);
const [colorImage, setColorImage] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("productColor")
            .get(urlParams.singleProductColorId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"colorName","colorImage"] }})
            .then((res) => {
                set_entity(res || {});
                const colorName = Array.isArray(res.colorName)
            ? res.colorName.map((elem) => ({ _id: elem._id, productColour: elem.productColour }))
            : res.colorName
                ? [{ _id: res.colorName._id, productColour: res.colorName.productColour }]
                : [];
        setColorName(colorName);
const colorImage = Array.isArray(res.colorImage)
            ? res.colorImage.map((elem) => ({ _id: elem._id, productColour: elem.productColour }))
            : res.colorImage
                ? [{ _id: res.colorImage._id, productColour: res.colorImage.productColour }]
                : [];
        setColorImage(colorImage);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "ProductColor", type: "error", message: error.message || "Failed get productColor" });
            });
    }, [props,urlParams.singleProductColorId]);


    const goBack = () => {
        navigate("/app/productColor");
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
                    <h3 className="m-0">Product Color</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>productColor/{urlParams.singleProductColorId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Default Color</label><p className="m-0" ><i id="defaultColor" className={`pi ${_entity?.defaultColor?"pi-check": "pi-times"}`}  ></i></p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Color Name</label>
                    {colorName.map((elem) => (
                        <Link key={elem._id} to={`/product/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.productColour}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Color Image</label>
                    {colorImage.map((elem) => (
                        <Link key={elem._id} to={`/product/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.productColour}</p>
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
        recordId={urlParams.singleProductColorId}
        user={props.user}
        alert={props.alert}
        serviceName="productColor"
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

export default connect(mapState, mapDispatch)(SingleProductColorPage);
