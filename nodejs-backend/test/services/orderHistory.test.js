const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("orderHistory service", async () => {
  let thisService;
  let orderHistoryCreated;
  let usersServiceResults;
  let users;

  const customerAddressCreated = await app.service("customerAddress").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"parentObjectId","phoneNumber":"new value","email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23});
const userDetailsCreated = await app.service("userDetails").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"new value","phoneNumber":"new value","email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"new value","phoneNumber":`${userDetailsCreated._id}`,"email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.276Z"});
const customerEmailCreated = await app.service("customerEmail").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"new value","phoneNumber":`${userDetailsCreated._id}`,"email":`${customerDetailsCreated._id}`,"customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.276Z"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"new value","phoneNumber":"parentObjectId","email":`${customerDetailsCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.276Z"});
const customerEmailCreated = await app.service("customerEmail").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":"parentObjectId","customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.276Z"});
const userDetailsCreated = await app.service("userDetails").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.276Z"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":"new value","customerName":`${userDetailsCreated._id}`,"fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.276Z"});
const orderCreated = await app.service("order").Model.create({"orderNumber":"new value","customerName":`${customerDetailsCreated._id}`,"fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.276Z","total":23,"date":"2026-05-20T07:21:03.276Z"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":`${orderCreated._id}`,"customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.276Z","total":23,"date":"2026-05-20T07:21:03.276Z","customer":"parentObjectId"});

  beforeEach(async () => {
    thisService = await app.service("orderHistory");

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
    assert.ok(thisService, "Registered the service (orderHistory)");
  });

  describe("#create", () => {
    const options = {"orderNumber":`${orderCreated._id}`,"customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.276Z","total":23,"date":"2026-05-20T07:21:03.276Z","customer":`${customerDetailsCreated._id}`};

    beforeEach(async () => {
      orderHistoryCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new orderHistory", () => {
      assert.strictEqual(orderHistoryCreated.orderNumber.toString(), options.orderNumber.toString());
assert.strictEqual(orderHistoryCreated.customer.toString(), options.customer.toString());
    });
  });

  describe("#get", () => {
    it("should retrieve a orderHistory by ID", async () => {
      const retrieved = await thisService.Model.findById(orderHistoryCreated._id);
      assert.strictEqual(retrieved._id.toString(), orderHistoryCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"orderNumber":`${orderCreated._id}`,"customer":`${customerDetailsCreated._id}`};

    it("should update an existing orderHistory ", async () => {
      const orderHistoryUpdated = await thisService.Model.findByIdAndUpdate(
        orderHistoryCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(orderHistoryUpdated.orderNumber.toString(), options.orderNumber.toString());
assert.strictEqual(orderHistoryUpdated.customer.toString(), options.customer.toString());
    });
  });

  describe("#delete", async () => {
    it("should delete a orderHistory", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("customerAddress").Model.findByIdAndDelete(customerAddressCreated._id);
await app.service("userDetails").Model.findByIdAndDelete(userDetailsCreated._id);
await app.service("customerDetails").Model.findByIdAndDelete(customerDetailsCreated._id);
await app.service("customerEmail").Model.findByIdAndDelete(customerEmailCreated._id);
await app.service("order").Model.findByIdAndDelete(orderCreated._id);;

      const orderHistoryDeleted = await thisService.Model.findByIdAndDelete(orderHistoryCreated._id);
      assert.strictEqual(orderHistoryDeleted._id.toString(), orderHistoryCreated._id.toString());
    });
  });
});