/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
        if (Object.hasOwnProperty.call(errorObj.errors, key)) {
            const element = errorObj.errors[key];
            if (element?.message) {
                errMsg.push(element.message);
            }
        }
    }
    return errMsg.length ? errMsg : errorObj.message ? errorObj.message : null;
};

const ProductPriceEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [basePrice, setBasePrice] = useState([])
const [discountedPrice, setDiscountedPrice] = useState([])
const [taxPercentage, setTaxPercentage] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

    useEffect(() => {
                                    // on mount product
                                    client
                                        .service("product")
                                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleProductId } })
                                        .then((res) => {
                                            setBasePrice(res.data.map((e) => { return { price: `${e["price"]}`,productSize: `${e["productSize"]}`, value: e._id }}));
                                        })
                                        .catch((error) => {
                                            console.debug({ error });
                                            props.alert({ title: "Product", type: "error", message: error.message || "Failed get product" });
                                        });
                                }, []);
 useEffect(() => {
                    //on mount category
                    client
                        .service("category")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleCategoryId } })
                        .then((res) => {
                            setDiscountedPrice(res.data.map((e) => { return { name: e['isSale'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Category", type: "error", message: error.message || "Failed get category" });
                        });
                }, []);
 useEffect(() => {
                    //on mount checkout
                    client
                        .service("checkout")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleCheckoutId } })
                        .then((res) => {
                            setTaxPercentage(res.data.map((e) => { return { name: e['subtotal'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Checkout", type: "error", message: error.message || "Failed get checkout" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            basePrice: _entity?.basePrice?._id,
currency: _entity?.currency,
discountedPrice: _entity?.discountedPrice?._id,
taxPercentage: _entity?.taxPercentage?._id,
        };

        setLoading(true);
        try {
            
        await client.service("productPrice").patch(_entity._id, _data);
        const eagerResult = await client
            .service("productPrice")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "basePrice",
                    service : "product",
                    select:["price","productSize"]},{
                    path : "discountedPrice",
                    service : "category",
                    select:["isSale"]},{
                    path : "taxPercentage",
                    service : "checkout",
                    select:["subtotal"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info productPrice updated successfully" });
        props.onEditResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to update info");
            props.alert({ type: "error", title: "Edit info", message: "Failed to update info" });
        }
        setLoading(false);
    };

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

    const basePriceOptions = basePrice.map((elem) => ({ name: elem.name, value: elem.value }));
const discountedPriceOptions = discountedPrice.map((elem) => ({ name: elem.name, value: elem.value }));
const taxPercentageOptions = taxPercentage.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Product Price" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="productPrice-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="basePrice">Base Price:</label>
                <Dropdown id="basePrice" value={_entity?.basePrice?._id} optionLabel="name" optionValue="value" options={basePriceOptions} onChange={(e) => setValByKey("basePrice", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["basePrice"]) && (
              <p className="m-0" key="error-basePrice">
                {error["basePrice"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="currency">Currency:</label>
                <InputNumber id="currency" className="w-full mb-3" mode="currency" currency="MYR" locale="en-US" value={_entity?.currency} onValueChange={(e) => setValByKey("currency", e.value)} useGrouping={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["currency"]) && (
              <p className="m-0" key="error-currency">
                {error["currency"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="discountedPrice">Discounted Price:</label>
                <Dropdown id="discountedPrice" value={_entity?.discountedPrice?._id} optionLabel="name" optionValue="value" options={discountedPriceOptions} onChange={(e) => setValByKey("discountedPrice", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["discountedPrice"]) && (
              <p className="m-0" key="error-discountedPrice">
                {error["discountedPrice"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="taxPercentage">Tax Percentage:</label>
                <Dropdown id="taxPercentage" value={_entity?.taxPercentage?._id} optionLabel="name" optionValue="value" options={taxPercentageOptions} onChange={(e) => setValByKey("taxPercentage", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["taxPercentage"]) && (
              <p className="m-0" key="error-taxPercentage">
                {error["taxPercentage"]}
              </p>
            )}
          </small>
            </div>
                <div className="col-12">&nbsp;</div>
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

export default connect(mapState, mapDispatch)(ProductPriceEditDialogComponent);
