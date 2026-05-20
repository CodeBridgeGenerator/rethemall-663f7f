
import { faker } from "@faker-js/faker";
export default (user,count,isSaleIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
brandName: faker.lorem.sentence("8"),
gender: faker.lorem.sentence("8"),
isSale: isSaleIds[i % isSaleIds.length],

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
