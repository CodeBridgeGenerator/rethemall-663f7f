const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("checkout service", async () => {
  let thisService;
  let checkoutCreated;
  let usersServiceResults;
  let users;

  const customerAddressCreated = await app.service("customerAddress").Model.create({"orderNumber":"new value","customer":"parentObjectId","customerName":"parentObjectId","fullName":"parentObjectId","phoneNumber":"new value","email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23});
const userDetailsCreated = await app.service("userDetails").Model.create({"orderNumber":"new value","customer":"parentObjectId","customerName":"parentObjectId","fullName":"new value","phoneNumber":"new value","email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":"new value","customer":"parentObjectId","customerName":"parentObjectId","fullName":"new value","phoneNumber":`${userDetailsCreated._id}`,"email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.164Z"});
const customerEmailCreated = await app.service("customerEmail").Model.create({"orderNumber":"new value","customer":"parentObjectId","customerName":"parentObjectId","fullName":"new value","phoneNumber":`${userDetailsCreated._id}`,"email":`${customerDetailsCreated._id}`,"customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.164Z"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":"new value","customer":"parentObjectId","customerName":"parentObjectId","fullName":"new value","phoneNumber":"parentObjectId","email":`${customerDetailsCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.165Z"});
const customerEmailCreated = await app.service("customerEmail").Model.create({"orderNumber":"new value","customer":"parentObjectId","customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":"parentObjectId","customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.165Z"});
const userDetailsCreated = await app.service("userDetails").Model.create({"orderNumber":"new value","customer":"parentObjectId","customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.165Z"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":"new value","customer":"parentObjectId","customerName":`${userDetailsCreated._id}`,"fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.165Z"});

  beforeEach(async () => {
    thisService = await app.service("checkout");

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
    assert.ok(thisService, "Registered the service (checkout)");
  });

  describe("#create", () => {
    const options = {"orderNumber":"new value","customer":`${customerDetailsCreated._id}`,"customerName":`${userDetailsCreated._id}`,"fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.165Z","paymentStatus":true,"paymentMethod":"new value"};

    beforeEach(async () => {
      checkoutCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new checkout", () => {
      assert.strictEqual(checkoutCreated.orderNumber, options.orderNumber);
assert.strictEqual(checkoutCreated.customer.toString(), options.customer.toString());
assert.strictEqual(checkoutCreated.paymentStatus, options.paymentStatus);
assert.strictEqual(checkoutCreated.paymentStatus, options.paymentStatus);
assert.strictEqual(checkoutCreated.paymentMethod, options.paymentMethod);
    });
  });

  describe("#get", () => {
    it("should retrieve a checkout by ID", async () => {
      const retrieved = await thisService.Model.findById(checkoutCreated._id);
      assert.strictEqual(retrieved._id.toString(), checkoutCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"orderNumber":"updated value","customer":`${customerDetailsCreated._id}`,"paymentStatus":false,"paymentMethod":"updated value"};

    it("should update an existing checkout ", async () => {
      const checkoutUpdated = await thisService.Model.findByIdAndUpdate(
        checkoutCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(checkoutUpdated.orderNumber, options.orderNumber);
assert.strictEqual(checkoutUpdated.customer.toString(), options.customer.toString());
assert.strictEqual(checkoutUpdated.paymentStatus, options.paymentStatus);
assert.strictEqual(checkoutUpdated.paymentStatus, options.paymentStatus);
assert.strictEqual(checkoutUpdated.paymentMethod, options.paymentMethod);
    });
  });

  describe("#delete", async () => {
    it("should delete a checkout", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("customerAddress").Model.findByIdAndDelete(customerAddressCreated._id);
await app.service("userDetails").Model.findByIdAndDelete(userDetailsCreated._id);
await app.service("customerDetails").Model.findByIdAndDelete(customerDetailsCreated._id);
await app.service("customerEmail").Model.findByIdAndDelete(customerEmailCreated._id);;

      const checkoutDeleted = await thisService.Model.findByIdAndDelete(checkoutCreated._id);
      assert.strictEqual(checkoutDeleted._id.toString(), checkoutCreated._id.toString());
    });
  });
});