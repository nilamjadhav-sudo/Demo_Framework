import { faker, Faker } from "@faker-js/faker";
export class RandomData {

    static getUserData() {
        return {
            name: faker.person.firstName(),
            lastname: faker.person.lastName(),
            zipcode: faker.location.zipCode(),
            mobileno:faker.number.mobileno(),

        }
    }
}

/*we can generate random test data using JavaScript methods or the Faker library.
const randomNumber = Math.floor(Math.random() * 1000);   for number
const randomEmail = `user${Math.floor(Math.random() * 10000)}@gmail.com`;   for gmail
const randomName = "User" + Date.now();     fro username
*/
//Faker is a popular library used in automation testing to generate realistic test data.
//npm install @faker-js/faker
//import faker import { faker } from '@faker-js/faker';