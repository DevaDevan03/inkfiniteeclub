// Change names and prices here, then save. The website updates by itself.
// Keep every quote mark, comma and bracket in place.
window.INK = {
  // Change true to false once your real prices are in. This hides the "Sample price" labels.
  showSampleLabels: true,

  // Snow, lights and Christmas decorations. Change true to false after the season.
  christmas: true,

  // Each tee: [photo code, NAME, big word behind the model, theme, PRICE, tee colour, ...]
  // Change the name, big word, colour name and price. Leave the photo code and everything after the colour name as they are.
  tees: [
    ['krishna','Krishna','KRISHNA','Devotional',599,'White','#f5f5f5','#680210',1,3,.97,0.845],
    ['saran','Saranam Ayyappa','SARANAM','Devotional',599,'Black','#141414','#dc9a2a',0,4,1,0.698],
    ['cat','No Worries Cat','NO WORRIES','Everyday',549,'Lilac','#b49ae0','#d6caf3',0,4,1,0.645],
    ['teddy','Just For You Teddy','TEDDY','Christmas',549,'White','#f5f5f5','#12605e',1,3,1,0.653],
    ['darsh','Ayyappa Darshanam','AYYAPPA','Devotional',599,'Black','#141414','#cfc9c1',0,3,.98,0.765],
    ['heart','Bow Heart','BOWS','Everyday',549,'White','#f5f5f5','#bf3462',1,3,1,0.674],
    ['snow','Rockstar Snowman','ROCKSTAR','Christmas',549,'Black','#141414','#a7c6da',0,3,1,0.654]
  ],

  // Plain tees with no print: price for every colour
  plainTee: 349,

  // Custom tee: starting price, extra for a large print, extra for oversized fit
  customTee: 499,
  largePrint: 100,
  oversized: 50,

  // Bulk orders: [quantity, price per tee]
  bulk: [['10 to 24', 449], ['25 to 49', 399], ['50 to 99', 369], ['100+', 339]]
};
