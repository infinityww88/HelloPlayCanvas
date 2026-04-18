import * as pc from 'https://cdn.jsdelivr.net/npm/playcanvas/build/playcanvas.mjs';
import { Rotator } from './rotator.js';

// 获取 canvas
const canvas = document.getElementById('app');

// 创建应用
const app = new pc.Application(canvas, {
    mouse: new pc.Mouse(canvas),
    touch: new pc.TouchDevice(canvas)
});

app.start();

// 适配屏幕
app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);
app.setCanvasResolution(pc.RESOLUTION_AUTO);

// ===== 创建立方体 =====
const box = new pc.Entity();
box.addComponent('model', { type: 'box' });
app.root.addChild(box);

// ===== 光源 =====
const light = new pc.Entity();
light.addComponent('light', {
    type: 'directional',
    color: new pc.Color(0.5, 1, 0.5)
});
light.setLocalEulerAngles(45, 30, 0);
app.root.addChild(light);

// ===== 相机 =====
const camera = new pc.Entity();
camera.addComponent('camera', {
    clearColor: new pc.Color(0.1, 0.1, 0.1)
});
camera.setPosition(0, 0, 3);
app.root.addChild(camera);

// ===== 使用自定义模块 =====
const rotator = new Rotator(box, 50);

// ===== 更新循环 =====
app.on('update', (dt) => {
    rotator.update(dt);
});