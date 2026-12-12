import { io } from "socket.io-client";
import fs from 'node:fs';

const BASE = 'http://localhost:3000';
const KEY = '1a26a959f30f5203c5de1d17ce3814a6f0c0b021d2264fc1';

const s = io(`${BASE}/stream`, {
	transports: ['websocket'],
	auth: {
		scannerKey: KEY,
		deviceId: 'test-scanner-1',
		label: 'Test',
		hwId: 'test-hw-id-12345678',
		appVersion: '99.0.0'
	}
});

s.on('connect', () => console.log('connected'));
s.on('connect_error', (e) => console.log('connect_error:', e.message));
s.on('disconnect', (r) => console.log('disconnect:', r));
s.on('blocked', (p) => console.log('blocked:', p));
s.on('viewer-joined', () => {
	console.log('viewer joined, kirim frame');
	setInterval(() => {
		s.emit('frame', fs.readFileSync('./src/test.jpg'), (a: any) => console.log('ack', a));
	}, 300);
});
