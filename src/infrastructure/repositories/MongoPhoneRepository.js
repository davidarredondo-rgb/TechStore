import PhoneRepository from "../../domain/repositories/PhoneRepository.js";
import PhoneModel from "../database/models/PhoneModel.js";

export default class MongoPhoneRepository extends PhoneRepository {
  async save(phone) {
    await PhoneModel.findOneAndUpdate(
      { name: phone.name },
      phone,
      { upsert: true, new: true }
    );
    return phone;
  }

  async findAll() {
    return await PhoneModel.find();
  }

 
}