export function generateBookingReference() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SG-${num}`;
}
