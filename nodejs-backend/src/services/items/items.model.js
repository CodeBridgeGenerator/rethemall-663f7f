
    module.exports = function (app) {
        const modelName = "items";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            orderNumber: { type: [Schema.Types.ObjectId], ref: "order", description: "isArray", comment: "Order Number, dropdown, false, true, true, true, true, true, true, order, order, one-to-one, orderNumber," },
product: { type: [Schema.Types.ObjectId], ref: "product", description: "isArray", comment: "Product, multiselect, false, true, true, true, true, true, true, product, product, one-to-many, productTitle," },
quantity: { type: Schema.Types.ObjectId, ref: "product_stock", comment: "Quantity, dropdown, false, true, true, true, true, true, true, productStock, product_stock, one-to-one, quantityAvailable:lastRestockedDate," },
productPrice: { type: Schema.Types.ObjectId, ref: "product_price", comment: "Product Price, dropdown, false, true, true, true, true, true, true, productPrice, product_price, one-to-one, basePrice," },
amount: { type: Schema.Types.ObjectId, ref: "checkout", comment: "Amount, dropdown, false, true, true, true, true, true, true, checkout, checkout, one-to-one, subtotal," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };