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

const ProductSizeEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [sizeCategory, setSizeCategory] = useState([])
const [sizeValue, setSizeValue] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount product
                    client
                        .service("product")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleProductId } })
                        .then((res) => {
                            setSizeCategory(res.data.map((e) => { return { name: e['productSize'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Product", type: "error", message: error.message || "Failed get product" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            availableSize: _entity?.availableSize,
        };

        setLoading(true);
        try {
            
        await client.service("productSize").patch(_entity._id, _data);
        const eagerResult = await client
            .service("productSize")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "sizeCategory",
                    service : "product",
                    select:["productSize"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info productSize updated successfully" });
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

    const sizeCategoryOptions = sizeCategory.map((elem) => ({ name: elem.name, value: elem.value }));
const sizeValueOptions = sizeValue.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Product Size" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="productSize-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="sizeCategory">Size Category:</label>
                <MultiSelect id="sizeCategory" value={_entity?.sizeCategory?.map((i) =>i._id)} options={sizeCategoryOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("sizeCategory", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["sizeCategory"]) && (
              <p className="m-0" key="error-sizeCategory">
                {error["sizeCategory"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="sizeValue">Size Value:</label>
                <MultiSelect id="sizeValue" value={_entity?.sizeValue?.map((i) =>i._id)} options={sizeValueOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("sizeValue", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["sizeValue"]) && (
              <p className="m-0" key="error-sizeValue">
                {error["sizeValue"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="availableSize">Available Size:</label>
                <InputText id="availableSize" className="w-full mb-3 p-inputtext-sm" value={_entity?.availableSize} onChange={(e) => setValByKey("availableSize", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["availableSize"]) && (
              <p className="m-0" key="error-availableSize">
                {error["availableSize"]}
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

export default connect(mapState, mapDispatch)(ProductSizeEditDialogComponent);
