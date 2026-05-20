/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from 'primereact/inputtext';
import { MultiSelect } from 'primereact/multiselect';
import { InputSwitch } from 'primereact/inputswitch';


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

const ProductColorEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [colorName, setColorName] = useState([])
const [colorImage, setColorImage] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount product
                    client
                        .service("product")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleProductId } })
                        .then((res) => {
                            setColorName(res.data.map((e) => { return { name: e['productColour'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Product", type: "error", message: error.message || "Failed get product" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            defaultColor: _entity?.defaultColor,
        };

        setLoading(true);
        try {
            
        await client.service("productColor").patch(_entity._id, _data);
        const eagerResult = await client
            .service("productColor")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "colorName",
                    service : "product",
                    select:["productColour"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info productColor updated successfully" });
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

    const colorNameOptions = colorName.map((elem) => ({ name: elem.name, value: elem.value }));
const colorImageOptions = colorImage.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Product Color" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="productColor-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="colorName">Color Name:</label>
                <MultiSelect id="colorName" value={_entity?.colorName?.map((i) =>i._id)} options={colorNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("colorName", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["colorName"]) && (
              <p className="m-0" key="error-colorName">
                {error["colorName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="colorImage">Color Image:</label>
                <MultiSelect id="colorImage" value={_entity?.colorImage?.map((i) =>i._id)} options={colorImageOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("colorImage", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["colorImage"]) && (
              <p className="m-0" key="error-colorImage">
                {error["colorImage"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="defaultColor">Default Color:</label>
                <InputSwitch id="defaultColor" className="ml-3" checked={_entity?.defaultColor} onChange={ (e) => setValByKey("defaultColor", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["defaultColor"]) && (
              <p className="m-0" key="error-defaultColor">
                {error["defaultColor"]}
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

export default connect(mapState, mapDispatch)(ProductColorEditDialogComponent);
