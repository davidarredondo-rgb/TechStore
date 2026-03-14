export default class GetAllPhones {
    constructor(phoneRepository){

        this.phoneRepository = phoneRepository;
    }

    async execute(){
        return await this.phoneRepository.findAll();
        
    }
}