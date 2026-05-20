
    module.exports = function (app) {
        const modelName = "product_size";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            sizeCategory: { type: [Schema.Types.ObjectId], ref: "product", description: "isArray", comment: "Size Category, multiselect, false, true, true, true, true, true, true, product, product, one-to-many, productSize," },
sizeValue: { type: [Schema.Types.ObjectId], ref: "product", description: "isArray", comment: "Size Value, multiselect, false, true, true, true, true, true, true, product, product, one-to-many, productSize," },
availableSize: { type:  String , comment: "Available Size, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };