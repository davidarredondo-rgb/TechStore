import MongoPhoneRepository from "../repositories/MongoPhoneRepository.js";
import CreatePhone from "./../../application/usecases/CreatePhone.js";
import GetAllPhones from "./../../application/usecases/GetAllPhones.js";
import PhoneController from "../../infrastructure/controllers/PhoneControllers.js";

const repository = new MongoPhoneRepository();

const createPhone = new CreatePhone(repository);
const getAllPhones = new GetAllPhones(repository);

const phoneController = new PhoneController({
    createPhone,
    getAllPhones
});

export { phoneController };