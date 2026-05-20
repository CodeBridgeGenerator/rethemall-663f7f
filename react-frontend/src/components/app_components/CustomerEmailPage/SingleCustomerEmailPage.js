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

import CustomerDetailsPage from "../CustomerDetailsPage/CustomerDetailsPage";
import UserDetailsPage from "../UserDetailsPage/UserDetailsPage";

const SingleCustomerEmailPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [fullName, setFullName] = useState([]);
const [email, setEmail] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("customerEmail")
            .get(urlParams.singleCustomerEmailId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"fullName","email"] }})
            .then((res) => {
                set_entity(res || {});
                const fullName = Array.isArray(res.fullName)
            ? res.fullName.map((elem) => ({ _id: elem._id, customerName: elem.customerName }))
            : res.fullName
                ? [{ _id: res.fullName._id, customerName: res.fullName.customerName }]
                : [];
        setFullName(fullName);
const email = Array.isArray(res.email)
            ? res.email.map((elem) => ({ _id: elem._id, customerEmail: elem.customerEmail }))
            : res.email
                ? [{ _id: res.email._id, customerEmail: res.email.customerEmail }]
                : [];
        setEmail(email);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "CustomerEmail", type: "error", message: error.message || "Failed get customerEmail" });
            });
    }, [props,urlParams.singleCustomerEmailId]);


    const goBack = () => {
        navigate("/app/customerEmail");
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
                    <h3 className="m-0">Customer Email</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>customerEmail/{urlParams.singleCustomerEmailId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Full Name</label>
                    {fullName.map((elem) => (
                        <Link key={elem._id} to={`/customerDetails/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.customerName}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Email</label>
                    {email.map((elem) => (
                        <Link key={elem._id} to={`/customerDetails/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.customerEmail}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      
    <div className="col-12 mt-2">
        <TabView>
        
                    <TabPanel header="Customer Details" leftIcon="pi pi-building-columns mr-2">
                        <CustomerDetailsPage/>
                    </TabPanel>
                    

                    <TabPanel header="User Details" leftIcon="pi pi-building-columns mr-2">
                        <UserDetailsPage/>
                    </TabPanel>
                    
        </TabView>
    </div>


      <CommentsSection
        recordId={urlParams.singleCustomerEmailId}
        user={props.user}
        alert={props.alert}
        serviceName="customerEmail"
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

export default connect(mapState, mapDispatch)(SingleCustomerEmailPage);
