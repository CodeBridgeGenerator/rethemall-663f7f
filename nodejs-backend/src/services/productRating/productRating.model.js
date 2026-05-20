
    module.exports = function (app) {
        const modelName = "product_rating";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            productName: { type: Schema.Types.ObjectId, ref: "product", comment: "Product Name, dropdown, false, true, true, true, true, true, true, product, product, one-to-one, productTitle," },
customerName: { type: Schema.Types.ObjectId, ref: "customer_details", comment: "Customer Name, dropdown, false, true, true, true, true, true, true, customerDetails, customer_details, one-to-one, customerName," },
starRating: { type: Number, max: 1000000, comment: "Star Rating, rating, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };