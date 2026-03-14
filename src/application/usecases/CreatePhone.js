import Phone from "../../domain/entities/Phone.js";


export default class CreatePhone {
    constructor(phoneRepository) {
        this.phoneRepository = phoneRepository;
    }

    async execute({ name, releaseYear }) {
        const phone = new Phone({ name, releaseYear });
        return await this.phoneRepository.save(phone);
    }
}
