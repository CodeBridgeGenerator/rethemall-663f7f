
import { faker } from "@faker-js/faker";
export default (user,count,customerNameIds,customerEmailIds,customerAddressIds,phoneNumberIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
customerName: customerNameIds[i % customerNameIds.length],
customerEmail: customerEmailIds[i % customerEmailIds.length],
customerAddress: customerAddressIds[i % customerAddressIds.length],
phoneNumber: phoneNumberIds[i % phoneNumberIds.length],
gender: faker.lorem.sentence(1),
dateOfBirth: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
