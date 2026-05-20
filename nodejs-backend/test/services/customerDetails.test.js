const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("customerDetails service", async () => {
  let thisService;
  let customerDetailCreated;
  let usersServiceResults;
  let users;

  const customerAddressCreated = await app.service("customerAddress").Model.create({"customerName":"parentObjectId","fullName":"parentObjectId","phoneNumber":"new value","email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23});
const userDetailsCreated = await app.service("userDetails").Model.create({"customerName":"parentObjectId","fullName":"new value","phoneNumber":"new value","email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"customerName":"parentObjectId","fullName":"new value","phoneNumber":`${userDetailsCreated._id}`,"email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.178Z"});
const customerEmailCreated = await app.service("customerEmail").Model.create({"customerName":"parentObjectId","fullName":"new value","phoneNumber":`${userDetailsCreated._id}`,"email":`${customerDetailsCreated._id}`,"customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.178Z"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"customerName":"parentObjectId","fullName":"new value","phoneNumber":"parentObjectId","email":`${customerDetailsCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.179Z"});
const customerEmailCreated = await app.service("customerEmail").Model.create({"customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":"parentObjectId","customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.179Z"});
const userDetailsCreated = await app.service("userDetails").Model.create({"customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.179Z"});

  beforeEach(async () => {
    thisService = await app.service("customerDetails");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (customerDetails)");
  });

  describe("#create", () => {
    const options = {"customerName":`${userDetailsCreated._id}`,"fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.179Z"};

    beforeEach(async () => {
      customerDetailCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new customerDetail", () => {
      assert.strictEqual(customerDetailCreated.customerName.toString(), options.customerName.toString());
assert.strictEqual(customerDetailCreated.customerEmail.toString(), options.customerEmail.toString());
assert.strictEqual(customerDetailCreated.customerAddress.toString(), options.customerAddress.toString());
assert.strictEqual(customerDetailCreated.phoneNumber.toString(), options.phoneNumber.toString());
assert.strictEqual(customerDetailCreated.gender, options.gender);
assert.strictEqual(customerDetailCreated.dateOfBirth.toISOString(), options.dateOfBirth);
    });
  });

  describe("#get", () => {
    it("should retrieve a customerDetail by ID", async () => {
      const retrieved = await thisService.Model.findById(customerDetailCreated._id);
      assert.strictEqual(retrieved._id.toString(), customerDetailCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"customerName":`${userDetailsCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":`${customerAddressCreated._id}`,"phoneNumber":`${userDetailsCreated._id}`,"gender":"updated value","dateOfBirth":"2026-05-20T07:21:03.179Z"};

    it("should update an existing customerDetail ", async () => {
      const customerDetailUpdated = await thisService.Model.findByIdAndUpdate(
        customerDetailCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(customerDetailUpdated.customerName.toString(), options.customerName.toString());
assert.strictEqual(customerDetailUpdated.customerEmail.toString(), options.customerEmail.toString());
assert.strictEqual(customerDetailUpdated.customerAddress.toString(), options.customerAddress.toString());
assert.strictEqual(customerDetailUpdated.phoneNumber.toString(), options.phoneNumber.toString());
assert.strictEqual(customerDetailUpdated.gender, options.gender);
assert.strictEqual(customerDetailUpdated.dateOfBirth.toISOString(), options.dateOfBirth);
    });
  });

  describe("#delete", async () => {
    it("should delete a customerDetail", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("customerAddress").Model.findByIdAndDelete(customerAddressCreated._id);
await app.service("userDetails").Model.findByIdAndDelete(userDetailsCreated._id);
await app.service("customerDetails").Model.findByIdAndDelete(customerDetailsCreated._id);
await app.service("customerEmail").Model.findByIdAndDelete(customerEmailCreated._id);;

      const customerDetailDeleted = await thisService.Model.findByIdAndDelete(customerDetailCreated._id);
      assert.strictEqual(customerDetailDeleted._id.toString(), customerDetailCreated._id.toString());
    });
  });
});