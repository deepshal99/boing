// Every number that decides how Boing feels. Metres, seconds, radians.
// While playing, press T to change these live.
export const tune = {
  // driving
  driveSpeed: 20, topSpeed: 30, push: 18, boostPush: 12, brake: 36, coast: 4, reverse: 11,
  turnSlow: 0.23, turnFast: 0.056, turnQuick: 15, driftTurn: 1.55,
  grip: 25, driftGrip: 4.5, keepSpeed: 0.6,
  // air
  gravity: 11, jump: 4.7, jumpHold: 22, jumpHoldTime: 0.18, secondJumpWindow: 1.4,
  rollSpeed: 9.5, rollPush: 7.5, rollTime: 0.62,
  airTurn: 5.2, airQuick: 6.5, level: 5,
  // walls and springs
  wallHold: 8, wallLift: 0.55, spring: 420, damping: 27, bodyBounce: 0.3,
  // boost tank, in seconds of boost
  tank: 3, lineRefill: 1.2, idleRefill: 0.25,
  // ball
  ballGravity: 10.5, ballBounce: 0.66, ballTop: 55, ballMass: 0.18, hitBounce: 0.35, hitPush: 0.55, hitFlat: 0.4, hitAim: 0.21,
  // powers
  powerTime: 12, flopReach: 13, padUp: 14.5, flatTime: 6, flatDrag: 2.6, bubbleTime: 3.5, bubblePush: 17,
};
