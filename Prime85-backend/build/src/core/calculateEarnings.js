"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateEarningShoot = exports.hoursWorkedShoot = void 0;
const hoursWorkedShoot = (start, end) => {
    const diffMs = Math.max(0, end.getTime() - start.getTime());
    return diffMs / (1000 * 60 * 60);
};
exports.hoursWorkedShoot = hoursWorkedShoot;
const calculateEarningShoot = (start, end, rate) => {
    const hours = (0, exports.hoursWorkedShoot)(start, end);
    return hours * rate;
};
exports.calculateEarningShoot = calculateEarningShoot;
