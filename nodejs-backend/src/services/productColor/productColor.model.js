
    module.exports = function (app) {
        const modelName = "product_color";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            colorName: { type: [Schema.Types.ObjectId], ref: "product", description: "isArray", comment: "Color Name, multiselect, false, true, true, true, true, true, true, product, product, one-to-many, productColour," },
colorImage: { type: [Schema.Types.ObjectId], ref: "product", description: "isArray", comment: "Color Image, multiselect, false, true, true, true, true, true, true, product, product, one-to-many, productColour," },
defaultColor: { type: [Boolean], required: false, description: "isArray", comment: "Default Color, switch, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };