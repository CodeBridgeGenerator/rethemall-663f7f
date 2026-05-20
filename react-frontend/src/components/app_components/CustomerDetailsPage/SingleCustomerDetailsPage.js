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

import ProductRatingPage from "../ProductRatingPage/ProductRatingPage";
import CartPage from "../CartPage/CartPage";
import CheckoutPage from "../CheckoutPage/CheckoutPage";
import CustomerEmailPage from "../CustomerEmailPage/CustomerEmailPage";
import OrderPage from "../OrderPage/OrderPage";
import OrderHistoryPage from "../OrderHistoryPage/OrderHistoryPage";

const SingleCustomerDetailsPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [customerName, setCustomerName] = useState([]);
const [customerEmail, setCustomerEmail] = useState([]);
const [customerAddress, setCustomerAddress] = useState([]);
const [phoneNumber, setPhoneNumber] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("customerDetails")
            .get(urlParams.singleCustomerDetailsId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"customerName","customerEmail","customerAddress","phoneNumber"] }})
            .then((res) => {
                set_entity(res || {});
                const customerName = Array.isArray(res.customerName)
            ? res.customerName.map((elem) => ({ _id: elem._id, fullName: elem.fullName }))
            : res.customerName
                ? [{ _id: res.customerName._id, fullName: res.customerName.fullName }]
                : [];
        setCustomerName(customerName);
const customerEmail = Array.isArray(res.customerEmail)
            ? res.customerEmail.map((elem) => ({ _id: elem._id, email: elem.email }))
            : res.customerEmail
                ? [{ _id: res.customerEmail._id, email: res.customerEmail.email }]
                : [];
        setCustomerEmail(customerEmail);
const customerAddress = Array.isArray(res.customerAddress)
            ? res.customerAddress.map((elem) => ({ _id: elem._id, addressType: elem.addressType }))
            : res.customerAddress
                ? [{ _id: res.customerAddress._id, addressType: res.customerAddress.addressType }]
                : [];
        setCustomerAddress(customerAddress);
const phoneNumber = Array.isArray(res.phoneNumber)
            ? res.phoneNumber.map((elem) => ({ _id: elem._id, phoneNumber: elem.phoneNumber }))
            : res.phoneNumber
                ? [{ _id: res.phoneNumber._id, phoneNumber: res.phoneNumber.phoneNumber }]
                : [];
        setPhoneNumber(phoneNumber);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "CustomerDetails", type: "error", message: error.message || "Failed get customerDetails" });
            });
    }, [props,urlParams.singleCustomerDetailsId]);


    const goBack = () => {
        navigate("/app/customerDetails");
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
                    <h3 className="m-0">Customer Details</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>customerDetails/{urlParams.singleCustomerDetailsId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Gender</label><p className="m-0 ml-3" >{_entity?.gender}</p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Customer Name</label>
                    {customerName.map((elem) => (
                        <Link key={elem._id} to={`/userDetails/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.fullName}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Customer Email</label>
                    {customerEmail.map((elem) => (
                        <Link key={elem._id} to={`/customerEmail/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.email}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Customer Address</label>
                    {customerAddress.map((elem) => (
                        <Link key={elem._id} to={`/customerAddress/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.addressType}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Phone Number</label>
                    {phoneNumber.map((elem) => (
                        <Link key={elem._id} to={`/userDetails/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.phoneNumber}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      
    <div className="col-12 mt-2">
        <TabView>
        
                    <TabPanel header="Product Rating" leftIcon="pi pi-building-columns mr-2">
                        <ProductRatingPage/>
                    </TabPanel>
                    

                    <TabPanel header="Cart" leftIcon="pi pi-building-columns mr-2">
                        <CartPage/>
                    </TabPanel>
                    

                    <TabPanel header="Checkout" leftIcon="pi pi-building-columns mr-2">
                        <CheckoutPage/>
                    </TabPanel>
                    

                    <TabPanel header="Customer Email" leftIcon="pi pi-building-columns mr-2">
                        <CustomerEmailPage/>
                    </TabPanel>
                    

                    <TabPanel header="Order" leftIcon="pi pi-building-columns mr-2">
                        <OrderPage/>
                    </TabPanel>
                    

                    <TabPanel header="Order History" leftIcon="pi pi-building-columns mr-2">
                        <OrderHistoryPage/>
                    </TabPanel>
                    
        </TabView>
    </div>


      <CommentsSection
        recordId={urlParams.singleCustomerDetailsId}
        user={props.user}
        alert={props.alert}
        serviceName="customerDetails"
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

export default connect(mapState, mapDispatch)(SingleCustomerDetailsPage);
