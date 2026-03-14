export default class PhoneController {

    constructor({ createPhone, getAllPhones }) {

        this.createPhone = createPhone            
        this.getAllPhones = getAllPhones    }

    async create(req, res) {
        try {
            const phone = await this.createPhone.execute(req.body);
            res.status(201).json(phone);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
    async getAll(req, res) {
        try {
            const phones = await this.getAllPhones.execute();
            res.status(200).json(phones);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}