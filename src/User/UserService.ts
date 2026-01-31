import { EventBroker } from "../core/event-broker.js";

export class UserService {

    private broker = EventBroker.getInstance()

    updateUser(id: number, data: any) :void {
        console.log(`UserService actualizado `);

        this.broker.notify('USER UPDATE', { id , data })
    }
}