
import { faker } from "@faker-js/faker";
export default (user,count,basePriceIds,discountedPriceIds,taxPercentageIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
basePrice: basePriceIds[i % basePriceIds.length],
currency: faker.lorem.sentence(1),
discountedPrice: discountedPriceIds[i % discountedPriceIds.length],
taxPercentage: taxPercentageIds[i % taxPercentageIds.length],

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
