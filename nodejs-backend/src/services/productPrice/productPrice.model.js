
    module.exports = function (app) {
        const modelName = "product_price";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            basePrice: { type: Schema.Types.ObjectId, ref: "product", comment: "Base Price, dropdown, false, true, true, true, true, true, true, product, product, one-to-one, price:productSize," },
currency: { type: Number, max: 10000000, comment: "Currency, currency, false, true, true, true, true, true, true, , , , ," },
discountedPrice: { type: Schema.Types.ObjectId, ref: "category", comment: "Discounted Price, dropdown, false, true, true, true, true, true, true, category, category, one-to-one, isSale," },
taxPercentage: { type: Schema.Types.ObjectId, ref: "checkout", comment: "Tax Percentage, dropdown, false, true, true, true, true, true, true, checkout, checkout, one-to-one, subtotal," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };