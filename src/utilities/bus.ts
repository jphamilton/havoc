import type { ShipBullet } from '@/scenes/game/shipbullet';

const Messages = {
    AttractModeEnd: 'ATTRACT_MODE_END',
    Resize: 'WINDOW_RESIZE',
    ShipBulletExpired: 'SHIP_BULLET_EXPIRED',
    ShipBulletFired: 'SHIP_FIRED',
} as const;

type Messages = typeof Messages;
type MessageName = Messages[keyof Messages];

type EventMap = {
    [Messages.AttractModeEnd]: [];
    [Messages.Resize]: [width: number, height: number];
    [Messages.ShipBulletExpired]: [bullet: ShipBullet];
    [Messages.ShipBulletFired]: [bullet: ShipBullet];
};

type Handler<K extends MessageName> = (...args: EventMap[K]) => void;

class EventBus {
    readonly Messages = Messages;

    private handlers = new Map<MessageName, Function[]>();

    subscribe<K extends MessageName>(event: K, handler: Handler<K>) {
        const list = this.handlers.get(event);
        if (list) {
            list.push(handler);
            return;
        }
        this.handlers.set(event, [handler]);
    }

    unsubscribe<K extends MessageName>(event: K, handler: Handler<K>) {
        const list = this.handlers.get(event);
        if (!list) {
            return;
        }
        this.handlers.set(event, list.filter(x => x !== handler));
    }

    send<K extends MessageName>(event: K, ...args: EventMap[K]) {
        const list = this.handlers.get(event);
        if (!list) {
            return;
        }
        for (const handler of list.slice()) {
            (handler as Handler<K>)(...args);
        }
    }
}

export const Bus = new EventBus();
