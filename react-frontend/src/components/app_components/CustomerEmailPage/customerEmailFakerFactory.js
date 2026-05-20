
import { faker } from "@faker-js/faker";
export default (user,count,fullNameIds,emailIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fullName: fullNameIds[i % fullNameIds.length],
email: emailIds[i % emailIds.length],

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
