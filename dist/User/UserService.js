import { EventBroker } from "../core/event-broker.js";
export class UserService {
    broker = EventBroker.getInstance();
    updateUser(id, data) {
        console.log(`UserService actualizado `);
        this.broker.notify('USER UPDATE', { id, data });
    }
}
//# sourceMappingURL=UserService.js.map