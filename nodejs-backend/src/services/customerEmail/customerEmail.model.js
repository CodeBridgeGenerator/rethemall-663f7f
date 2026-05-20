
    module.exports = function (app) {
        const modelName = "customer_email";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fullName: { type: Schema.Types.ObjectId, ref: "customer_details", comment: "Full Name, dropdown, false, true, true, true, true, true, true, customerDetails, customer_details, one-to-one, customerName," },
email: { type: Schema.Types.ObjectId, ref: "customer_details", comment: "Email, dropdown, false, true, true, true, true, true, true, customerDetails, customer_details, one-to-one, customerEmail," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };