export class Rotator {
    constructor(entity, speed = 10) {
        this.entity = entity;
        this.speed = speed;
    }

    update(dt) {
        this.entity.rotate(0, this.speed * dt, 0);
    }
}