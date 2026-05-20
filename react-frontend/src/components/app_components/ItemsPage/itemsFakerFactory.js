
import { faker } from "@faker-js/faker";
export default (user,count,orderNumberIds,quantityIds,productPriceIds,amountIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
orderNumber: orderNumberIds[i % orderNumberIds.length],
quantity: quantityIds[i % quantityIds.length],
productPrice: productPriceIds[i % productPriceIds.length],
amount: amountIds[i % amountIds.length],

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
