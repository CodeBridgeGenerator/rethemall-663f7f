const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("customerEmail service", async () => {
  let thisService;
  let customerEmailCreated;
  let usersServiceResults;
  let users;

  const customerEmailCreated = await app.service("customerEmail").Model.create({"fullName":"parentObjectId","customerName":"parentObjectId","phoneNumber":"new value","email":"parentObjectId","customerEmail":"parentObjectId"});
const customerAddressCreated = await app.service("customerAddress").Model.create({"fullName":"parentObjectId","customerName":"parentObjectId","phoneNumber":"new value","email":"parentObjectId","customerEmail":`${customerEmailCreated._id}`,"customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23});
const userDetailsCreated = await app.service("userDetails").Model.create({"fullName":"new value","customerName":"parentObjectId","phoneNumber":"new value","email":"parentObjectId","customerEmail":`${customerEmailCreated._id}`,"customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"fullName":"new value","customerName":"parentObjectId","phoneNumber":`${userDetailsCreated._id}`,"email":"parentObjectId","customerEmail":`${customerEmailCreated._id}`,"customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.207Z"});
const customerEmailCreated = await app.service("customerEmail").Model.create({"fullName":"new value","customerName":"parentObjectId","phoneNumber":`${userDetailsCreated._id}`,"email":`${customerDetailsCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.207Z"});
const userDetailsCreated = await app.service("userDetails").Model.create({"fullName":"new value","customerName":"parentObjectId","phoneNumber":`${userDetailsCreated._id}`,"email":`${customerEmailCreated._id}`,"customerEmail":`${customerEmailCreated._id}`,"customerAddress":`${customerAddressCreated._id}`,"addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.207Z"});
const customerDetailsCreated = await app.service("customerDetails").Model.create({"fullName":"new value","customerName":`${userDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":`${customerEmailCreated._id}`,"customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.208Z"});

  beforeEach(async () => {
    thisService = await app.service("customerEmail");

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
    assert.ok(thisService, "Registered the service (customerEmail)");
  });

  describe("#create", () => {
    const options = {"fullName":`${customerDetailsCreated._id}`,"customerName":`${userDetailsCreated._id}`,"phoneNumber":"parentObjectId","email":"parentObjectId","customerEmail":"parentObjectId","customerAddress":"parentObjectId","addressType":"new value","country":"new value","addressLine1":"new value","addressLine2":"new value","city":"new value","postalCode":23,"passwordHash":"new value","gender":"new value","dateOfBirth":"2026-05-20T07:21:03.208Z"};

    beforeEach(async () => {
      customerEmailCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new customerEmail", () => {
      assert.strictEqual(customerEmailCreated.fullName.toString(), options.fullName.toString());
assert.strictEqual(customerEmailCreated.email.toString(), options.email.toString());
    });
  });

  describe("#get", () => {
    it("should retrieve a customerEmail by ID", async () => {
      const retrieved = await thisService.Model.findById(customerEmailCreated._id);
      assert.strictEqual(retrieved._id.toString(), customerEmailCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fullName":`${customerDetailsCreated._id}`,"email":`${customerDetailsCreated._id}`};

    it("should update an existing customerEmail ", async () => {
      const customerEmailUpdated = await thisService.Model.findByIdAndUpdate(
        customerEmailCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(customerEmailUpdated.fullName.toString(), options.fullName.toString());
assert.strictEqual(customerEmailUpdated.email.toString(), options.email.toString());
    });
  });

  describe("#delete", async () => {
    it("should delete a customerEmail", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("customerEmail").Model.findByIdAndDelete(customerEmailCreated._id);
await app.service("customerAddress").Model.findByIdAndDelete(customerAddressCreated._id);
await app.service("userDetails").Model.findByIdAndDelete(userDetailsCreated._id);
await app.service("customerDetails").Model.findByIdAndDelete(customerDetailsCreated._id);;

      const customerEmailDeleted = await thisService.Model.findByIdAndDelete(customerEmailCreated._id);
      assert.strictEqual(customerEmailDeleted._id.toString(), customerEmailCreated._id.toString());
    });
  });
});