const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("order service", async () => {
  let thisService;
  let orderCreated;
  let usersServiceResults;
  let users;

  const customerAddressCreated = await app.service("customerAddress").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"parentObjectId","phoneNumber":"new value","email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23});
const userDetailsCreated = await app.service("userDetails").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"new value","phoneNumber":"new value","email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"new value","phoneNumber":`${userDetailsCreated._id}`,"email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.224Z"});
const customerEmailCreated = await app.service("customerEmail").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"new value","phoneNumber":`${userDetailsCreated._id}`,"email":`${customerDetailsCreated._id}`,"customerEmail":"parentObjectId","customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.224Z"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":"new value","phoneNumber":"parentObjectId","email":`${customerDetailsCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.224Z"});
const customerEmailCreated = await app.service("customerEmail").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":"parentObjectId","customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.224Z"});
const userDetailsCreated = await app.service("userDetails").Model.create({"orderNumber":"new value","customerName":"parentObjectId","fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.224Z"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"orderNumber":"new value","customerName":`${userDetailsCreated._id}`,"fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.225Z"});

  beforeEach(async () => {
    thisService = await app.service("order");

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
    assert.ok(thisService, "Registered the service (order)");
  });

  describe("#create", () => {
    const options = {"orderNumber":"new value","customerName":`${customerDetailsCreated._id}`,"fullName":`${customerDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.225Z","total":23,"date":"2026-05-20T07:21:03.225Z"};

    beforeEach(async () => {
      orderCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new order", () => {
      assert.strictEqual(orderCreated.orderNumber, options.orderNumber);
assert.strictEqual(orderCreated.customerName.toString(), options.customerName.toString());
assert.strictEqual(orderCreated.total, options.total);
assert.strictEqual(orderCreated.date.toISOString(), options.date);
    });
  });

  describe("#get", () => {
    it("should retrieve a order by ID", async () => {
      const retrieved = await thisService.Model.findById(orderCreated._id);
      assert.strictEqual(retrieved._id.toString(), orderCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"orderNumber":"updated value","customerName":`${customerDetailsCreated._id}`,"total":100,"date":"2026-05-20T07:21:03.225Z"};

    it("should update an existing order ", async () => {
      const orderUpdated = await thisService.Model.findByIdAndUpdate(
        orderCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(orderUpdated.orderNumber, options.orderNumber);
assert.strictEqual(orderUpdated.customerName.toString(), options.customerName.toString());
assert.strictEqual(orderUpdated.total, options.total);
assert.strictEqual(orderUpdated.date.toISOString(), options.date);
    });
  });

  describe("#delete", async () => {
    it("should delete a order", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("customerAddress").Model.findByIdAndDelete(customerAddressCreated._id);
await app.service("userDetails").Model.findByIdAndDelete(userDetailsCreated._id);
await app.service("customerDetails").Model.findByIdAndDelete(customerDetailsCreated._id);
await app.service("customerEmail").Model.findByIdAndDelete(customerEmailCreated._id);;

      const orderDeleted = await thisService.Model.findByIdAndDelete(orderCreated._id);
      assert.strictEqual(orderDeleted._id.toString(), orderCreated._id.toString());
    });
  });
});