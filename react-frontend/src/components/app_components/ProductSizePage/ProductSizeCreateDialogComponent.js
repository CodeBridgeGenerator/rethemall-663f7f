import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { MultiSelect } from "primereact/multiselect";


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

const ProductSizeCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [sizeCategory, setSizeCategory] = useState([])
const [sizeValue, setSizeValue] = useState([])

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [sizeCategory,sizeValue], setError);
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
            sizeCategory: _entity?.sizeCategory,sizeValue: _entity?.sizeValue,availableSize: _entity?.availableSize,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("productSize").create(_data);
        const eagerResult = await client
            .service("productSize")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "sizeCategory",
                    service : "product",
                    select:["productSize"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Product Size updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Product Size" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount product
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
        <Dialog header="Create Product Size" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="productSize-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="sizeCategory">Size Category:</label>
                <MultiSelect id="sizeCategory" value={_entity?.sizeCategory} options={sizeCategoryOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("sizeCategory", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["sizeCategory"]) ? (
              <p className="m-0" key="error-sizeCategory">
                {error["sizeCategory"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="sizeValue">Size Value:</label>
                <MultiSelect id="sizeValue" value={_entity?.sizeValue} options={sizeValueOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("sizeValue", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["sizeValue"]) ? (
              <p className="m-0" key="error-sizeValue">
                {error["sizeValue"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="availableSize">Available Size:</label>
                <InputText id="availableSize" className="w-full mb-3 p-inputtext-sm" value={_entity?.availableSize} onChange={(e) => setValByKey("availableSize", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["availableSize"]) ? (
              <p className="m-0" key="error-availableSize">
                {error["availableSize"]}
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

export default connect(mapState, mapDispatch)(ProductSizeCreateDialogComponent);
