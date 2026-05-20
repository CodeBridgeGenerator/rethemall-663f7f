
import { faker } from "@faker-js/faker";
export default (user,count,productNameIds,customerNameIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
productName: productNameIds[i % productNameIds.length],
customerName: customerNameIds[i % customerNameIds.length],
starRating: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
