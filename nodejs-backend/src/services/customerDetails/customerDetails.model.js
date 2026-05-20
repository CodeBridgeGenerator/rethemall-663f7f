
    module.exports = function (app) {
        const modelName = "customer_details";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            customerName: { type: Schema.Types.ObjectId, ref: "user_details", comment: "Customer Name, dropdown, false, true, true, true, true, true, true, userDetails, user_details, one-to-one, fullName," },
customerEmail: { type: Schema.Types.ObjectId, ref: "customer_email", comment: "Customer Email, dropdown, false, true, true, true, true, true, true, customerEmail, customer_email, one-to-one, email," },
customerAddress: { type: Schema.Types.ObjectId, ref: "customer_address", comment: "Customer Address, dropdown, false, true, true, true, true, true, true, customerAddress, customer_address, one-to-one, addressType:addressLine1:addressLine2:city:postalCode," },
phoneNumber: { type: Schema.Types.ObjectId, ref: "user_details", comment: "Phone Number, dropdown, false, true, true, true, true, true, true, userDetails, user_details, one-to-one, phoneNumber," },
gender: { type:  String , comment: "Gender, p, false, true, true, true, true, true, true, , , , ," },
dateOfBirth: { type: Date, comment: "Date Of Birth, p_date, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };