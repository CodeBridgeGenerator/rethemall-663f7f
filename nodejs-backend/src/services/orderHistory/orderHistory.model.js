
    module.exports = function (app) {
        const modelName = "order_history";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            orderNumber: { type: [Schema.Types.ObjectId], ref: "order", description: "isArray", comment: "Order Number, multiselect, false, true, true, true, true, true, true, order, order, one-to-many, orderNumber," },
customer: { type: Schema.Types.ObjectId, ref: "customer_details", comment: "Customer, dropdown, false, true, true, true, true, true, true, customerDetails, customer_details, one-to-one, customerName," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };