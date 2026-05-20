
    module.exports = function (app) {
        const modelName = "product_stock";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            productName: { type: [Schema.Types.ObjectId], ref: "product", description: "isArray", comment: "Product Name, dropdown, false, true, true, true, true, true, true, product, product, one-to-one, productTitle," },
quantityAvailable: { type: Number, max: 1000000, comment: "Quantity Available, p_number, false, true, true, true, true, true, true, , , , ," },
lastRestockedDate: { type: Date, comment: "Last Restocked Date, p_date, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };