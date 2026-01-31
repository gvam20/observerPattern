export class EventBroker {
    static instance;
    observers = new Set();
    constructor() { }
    static getInstance() {
        if (!EventBroker.instance) {
            EventBroker.instance = new EventBroker();
        }
        return EventBroker.instance;
    }
    subscribe(observer) {
        this.observers.add(observer);
    }
    unsubscribe(observer) {
        this.observers.delete(observer);
    }
    notify(event, data) {
        this.observers.forEach(item => item.update(event, data));
    }
}
//# sourceMappingURL=event-broker.js.map