export const moves = {
  seats: {cost:15000, extraSeats:8, extraDemand:0},
  offer: {cost:4000, extraSeats:0, extraDemand:10}
};
export const shifts = {
  rush:{time:'SATURDAY · 7:00 PM', name:'The encore rush', scene:'A concert just let out. Fans are lining up for your photocard drink set.', detail:'Each guest needs one seat for this service window.', seats:24, guests:36, kitchen:34},
  quiet:{time:'TUESDAY · 3:00 PM', name:'The quiet B-side', scene:'The music sounds louder than usual. Most seats are empty, and your barista is polishing the same glass twice.', detail:'Each guest needs one seat for this service window.', seats:24, guests:16, kitchen:29}
};
export const opening = 100000;
export function settle(shift, move){
  const demand=shift.guests+move.extraDemand;
  const room=shift.seats+move.extraSeats;
  const served=Math.min(demand, room, shift.kitchen);
  const extraServed=Math.max(0,served-shift.guests);
  const discounted=move===moves.offer ? Math.min(8,served)+extraServed : 0;
  const sales=8500*served-1500*discounted;
  const supply=3000*served, overhead=70000;
  const promo=move===moves.offer?move.cost:0, equipment=move===moves.seats?move.cost:0;
  const profit=sales-supply-overhead-promo;
  return {demand,room,served,missed:demand-served,discounted,sales,supply,overhead,promo,equipment,profit,spent:move.cost,end:opening+profit-equipment};
}
