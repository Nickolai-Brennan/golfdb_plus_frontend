// Synthetic entities and observations: no external calls, actual standings or predictions.
export const fixture={
 players:[{name:'Alex Fairway',country:'USA',initials:'AM',score:-12,rating:94,attrs:[96,87,95,89],rank:1},{name:'Jamie Park',country:'KOR',initials:'JP',score:-10,rating:91,attrs:[89,93,90,92],rank:2},{name:'Jordan Ellis',country:'CAN',initials:'JE',score:-8,rating:88,attrs:[92,84,89,86],rank:3},{name:'Casey Reed',country:'AUS',initials:'CR',score:-6,rating:86,attrs:[85,88,88,83],rank:4}],
 event:{name:'Coastal Invitational',course:'Harbor Dunes Golf Club',location:'Illustrative coastal venue',dates:'July 8–11, 2027',purse:'$8.5M',par:72,yards:7350,field:144},
 metrics:[['Ball speed','182 mph'],['Carry','315 yd'],['Spin','2,692 rpm'],['Apex','127 ft']] as [string,string][],
 trend:[0.6,1.2,0.9,1.8,1.5,2.2,2.6], forecast:[['Win',8],['Top 5',24],['Top 10',42],['Top 20',67],['Make cut',91]] as [string,number][],
 shots:[[43,48],[48,51],[50,47],[52,56],[58,51],[39,61],[61,66],[34,43],[65,40],[47,36],[55,43],[70,58],[42,55]],
 holes:[4,4,3,5,4,4,3,5,4,4,3,4,5,4,4,3,5,4],
};
