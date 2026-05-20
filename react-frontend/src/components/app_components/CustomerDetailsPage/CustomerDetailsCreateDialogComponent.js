import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
      if (Object.hasOwnProperty.call(errorObj.errors, key)) {
        const element = errorObj.errors[key];
        if (element?.message) {
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const CustomerDetailsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [customerName, setCustomerName] = useState([])
const [customerEmail, setCustomerEmail] = useState([])
const [customerAddress, setCustomerAddress] = useState([])
const [phoneNumber, setPhoneNumber] = useState([])

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [customerName,customerEmail,customerAddress,phoneNumber], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
        
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            customerName: _entity?.customerName?._id,customerEmail: _entity?.customerEmail?._id,customerAddress: _entity?.customerAddress?._id,phoneNumber: _entity?.phoneNumber?._id,gender: _entity?.gender,dateOfBirth: _entity?.dateOfBirth,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("customerDetails").create(_data);
        const eagerResult = await client
            .service("customerDetails")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "customerName",
                    service : "userDetails",
                    select:["fullName"]},{
                    path : "customerEmail",
                    service : "customerEmail",
                    select:["email"]},{
                    path : "customerAddress",
                    service : "customerAddress",
                    select:["addressType","addressLine1","addressLine2","city","postalCode"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Customer Details updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Customer Details" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount userDetails
                    client
                        .service("userDetails")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleUserDetailsId } })
                        .then((res) => {
                            setCustomerName(res.data.map((e) => { return { name: e['fullName'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "UserDetails", type: "error", message: error.message || "Failed get userDetails" });
                        });
                }, []);

useEffect(() => {
                    // on mount customerEmail
                    client
                        .service("customerEmail")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleCustomerEmailId } })
                        .then((res) => {
                            setCustomerEmail(res.data.map((e) => { return { name: e['email'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "CustomerEmail", type: "error", message: error.message || "Failed get customerEmail" });
                        });
                }, []);

useEffect(() => {
                    // on mount customerAddress
                    client
                        .service("customerAddress")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleCustomerAddressId } })
                        .then((res) => {
                            setCustomerAddress(res.data.map((e) => { return { addressType: `${e["addressType"]}`,addressLine1: `${e["addressLine1"]}`,addressLine2: `${e["addressLine2"]}`,city: `${e["city"]}`,postalCode: `${e["postalCode"]}`, value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "CustomerAddress", type: "error", message: error.message || "Failed get customerAddress" });
                        });
                }, []);

    const renderFooter = () => (
        <div className="flex justify-content-end">
            <Button label="save" className="p-button-text no-focus-effect" onClick={onSave} loading={loading} />
            <Button label="close" className="p-button-text no-focus-effect p-button-secondary" onClick={props.onHide} />
        </div>
    );

    const setValByKey = (key, val) => {
        let new_entity = { ..._entity, [key]: val };
        set_entity(new_entity);
        setError({});
    };

    const customerNameOptions = customerName.map((elem) => ({ name: elem.name, value: elem.value }));
const customerEmailOptions = customerEmail.map((elem) => ({ name: elem.name, value: elem.value }));
const customerAddressOptions = customerAddress.map((elem) => ({ name: elem.name, value: elem.value }));
const phoneNumberOptions = phoneNumber.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Create Customer Details" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="customerDetails-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="customerName">Customer Name:</label>
                <Dropdown id="customerName" value={_entity?.customerName?._id} optionLabel="name" optionValue="value" options={customerNameOptions} onChange={(e) => setValByKey("customerName", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["customerName"]) ? (
              <p className="m-0" key="error-customerName">
                {error["customerName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="customerEmail">Customer Email:</label>
                <Dropdown id="customerEmail" value={_entity?.customerEmail?._id} optionLabel="name" optionValue="value" options={customerEmailOptions} onChange={(e) => setValByKey("customerEmail", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["customerEmail"]) ? (
              <p className="m-0" key="error-customerEmail">
                {error["customerEmail"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="customerAddress">Customer Address:</label>
                <Dropdown id="customerAddress" value={_entity?.customerAddress?._id} optionLabel="name" optionValue="value" options={customerAddressOptions} onChange={(e) => setValByKey("customerAddress", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["customerAddress"]) ? (
              <p className="m-0" key="error-customerAddress">
                {error["customerAddress"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="phoneNumber">Phone Number:</label>
                <Dropdown id="phoneNumber" value={_entity?.phoneNumber?._id} optionLabel="name" optionValue="value" options={phoneNumberOptions} onChange={(e) => setValByKey("phoneNumber", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["phoneNumber"]) ? (
              <p className="m-0" key="error-phoneNumber">
                {error["phoneNumber"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="gender">Gender:</label>
                <InputText id="gender" className="w-full mb-3 p-inputtext-sm" value={_entity?.gender} onChange={(e) => setValByKey("gender", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["gender"]) ? (
              <p className="m-0" key="error-gender">
                {error["gender"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="dateOfBirth">Date Of Birth:</label>
                <Calendar id="dateOfBirth"  value={_entity?.dateOfBirth ? new Date(_entity?.dateOfBirth) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("dateOfBirth", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["dateOfBirth"]) ? (
              <p className="m-0" key="error-dateOfBirth">
                {error["dateOfBirth"]}
              </p>
            ) : null}
          </small>
            </div>
            <small className="p-error">
                {Array.isArray(Object.keys(error))
                ? Object.keys(error).map((e, i) => (
                    <p className="m-0" key={i}>
                        {e}: {error[e]}
                    </p>
                    ))
                : error}
            </small>
            </div>
        </Dialog>
    );
};

const mapState = (state) => {
    const { user } = state.auth;
    return { user };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(CustomerDetailsCreateDialogComponent);
