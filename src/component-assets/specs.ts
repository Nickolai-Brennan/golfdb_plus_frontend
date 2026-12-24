// Explicit per-asset fixture definitions, ordered by permanent registry IDs.
// Format: visual kind ~ headline ~ label=value;... . Values are synthetic,
// not sourced statistics. Distinct semantic labels matter more than unique shells.
export type VisualKind='banner'|'metrics'|'profile'|'table'|'chart'|'map'|'flight'|'surface'|'radar'|'probability'|'calculator'|'article'|'carousel'|'calendar'|'progress'|'range';
const descriptions = [
`banner~Beyond the scorecard~Subheading=Explore player, course and shot intelligence
banner~Coastal Invitational~Date=July 8–11, 2027;Venue=Harbor Dunes
banner~Alex Fairway~Rating=94;Country=USA
banner~Harbor Dunes~Par=72;Yardage=7350 yd
banner~Round 3 in progress~Leader=Alex Fairway;Score=-12
banner~Next on tour~Event=Ridge Open;Week=August 9
banner~Championship week~Field=156 players;Format=72 holes
banner~Tournament update~Headline=Round 2 delayed by weather
carousel~News desk~Update 1=Round 2 delayed;Update 2=New research release;Update 3=Schedule posted
banner~Research membership~Access=Research library;Status=Preview only
banner~Developer API~Contract=OpenAPI;Access=Authorized only
banner~Shot Lab~Feature=Shot paths and dispersion
banner~Caddy Zone~Feature=Target areas and scoring
banner~Research release~Study=Approach proximity baselines
banner~Partner showcase~Partner=Example Golf Partner;Disclosure=Sample sponsor
banner~Season kickoff~Season=2027;Events=Illustrative 40
banner~Season recap~Winner=Alex Fairway;Wins=3
banner~Record watch~Achievement=Career low round;Score=61`,
`calendar~Coastal Invitational~Week=July 5–11, 2027;Course=Harbor Dunes;Status=Upcoming
calendar~Ridge Open~Round=Saturday;Status=In progress;Venue=Ridge Park
calendar~Lakeside Classic~Winner=Jamie Park;Score=-18;Status=Completed
table~This week on tour~Monday=Practice;Wednesday=Pro-am;Thursday=Round 1;Friday=Round 2;Saturday=Round 3;Sunday=Final
calendar~July 2027~Week 1=Coastal Invitational;Week 2=Break;Week 3=Ridge Open;Week 4=Lakeside Classic
table~Season schedule~July=Coastal Invitational;August=Ridge Open;September=Lakeside Classic
carousel~Tour stops~July=Coastal Invitational;August=Ridge Open;September=Lakeside Classic
metrics~Opening round countdown (static)~Days=12;Hours=8;Minutes=34
table~Thursday tee times~08:10=Alex Fairway;08:20=Jamie Park;08:30=Jordan Ellis
table~Featured group~08:10=Alex Fairway / Jamie Park / Casey Reed;Tee=1
table~Tournament rounds~R1=Thursday;R2=Friday;R3=Saturday;R4=Sunday
table~Illustrative broadcast window~Thursday=13:00–17:00;Friday=13:00–17:00;Saturday=15:00–18:00
calendar~Next: Ridge Open~Week=August 9–15;Venue=Ridge Park
map~Tournament location (schematic)~Venue=Harbor Dunes;Region=Coastal example
table~Major calendar~April=Championship A;May=Championship B;June=Championship C;July=Championship D
table~Alex Fairway upcoming~July=Coastal Invitational;August=Ridge Open`,
`profile~Alex Fairway~Country=USA;Rating=94;Tour=PGA
profile~Featured competitor~Country=USA;Rating=94;Season wins=3
profile~Player spotlight~Player=Jamie Park;Country=KOR;Rating=91
radar~Alex Fairway trading card~Power=96;Accuracy=87;Approach=95;Putting=89
radar~Player ratings~Power=96;Accuracy=87;Approach=95;Putting=89;Recovery=83
metrics~World ranking (sample)~Rank=4;Prior rank=6;Movement=+2
chart~Recent form (SG/round)~R1=0.6;R2=1.2;R3=0.9;R4=1.8;R5=1.5
metrics~Career summary~Wins=9;Starts=130;Top 10=38
table~Equipment profile~Driver=Sample 9°;Irons=Sample 4–PW;Putter=Sample blade
metrics~Career earnings (sample)~Season=$4.2M;Career=$18.6M
radar~Star status (sample)~Recognition=82;Social=76;Attendance=65;Endorsement=70
range~Three-year potential (sample)~Floor=74;Central=84;Ceiling=93
profile~Rookie spotlight~Player=Casey Reed;Country=AUS;Starts=12;Top 10=2
profile~Amateur prospect~Player=Jordan Ellis;Country=CAN;Amateur rank=12
table~Side-by-side player comparison~Driving=Alex 315 yd / Jamie 292 yd;SG approach=Alex +1.2 / Jamie +0.9;Putting=Alex +0.4 / Jamie +0.6
metrics~Milestone watch~Wins=9;Career top 10=38;Lowest round=61
profile~Country representation~Player=Jamie Park;Country=KOR;Rating=91
chart~Season scoring trend~Jan=71.2;Mar=70.8;May=70.1;Jul=69.8`,
`metrics~Coastal Invitational~Field=144 players;Purse=$8.5M;Par=72
profile~Champion: Jamie Park~Score=-18;Margin=2 strokes;Rounds=4
profile~Defending champion~Player=Alex Fairway;Prior score=-16
table~Event history~2024=Casey Reed;2025=Jordan Ellis;2026=Alex Fairway
progress~Prestige rating~Prestige=78
progress~Field strength~Field quality=86
metrics~Prize purse~Total=$8.5M;Winner example=$1.53M
table~Points distribution (sample)~1st=500;2nd=300;3rd=190
metrics~Tournament conditions~Temperature=76°F;Wind=12 mph;Rain chance=20%
profile~Tournament venue~Course=Harbor Dunes;Par=72;Length=7350 yd
table~Event records (sample)~Lowest round=61;Lowest total=-22;Largest margin=7 strokes
table~Leaderboard preview~Alex Fairway=-12;Jamie Park=-10;Jordan Ellis=-8;Casey Reed=-6
probability~Projected winner (sample)~Alex=35;Jamie=25;Jordan=20;Other=20
range~Cut line forecast (sample)~Low=-3;Central=-1;High=1
table~Tournament results~Winner=Jamie Park;Runner-up=Alex Fairway;Winning score=-18
metrics~Scoring conditions~Field average=70.8;Wind=12 mph;Par=72`,
`metrics~Harbor Dunes~Par=72;Length=7350 yd;Difficulty=86/100
progress~Course difficulty~Difficulty=86
map~Course architecture (schematic)~Fairway=Wide;Hazards=Left bunkers;Green=Raised
radar~Course requirements~Driving=84;Approach=92;Recovery=76;Putting=85
table~Course scorecard~1=4;2=4;3=3;4=5;5=4;6=4;7=3;8=5;9=4;10=4;11=3;12=4;13=5;14=4;15=4;16=3;17=5;18=4
map~Overhead course schematic (not aerial imagery)~Layout=Dogleg;Surface=Synthetic
table~Course similarity~Ridge Park=83/100;Lakeside=74/100;Prairie Club=65/100
table~Turf reference~Fairway=Bermudagrass;Rough=Ryegrass;Green=Bentgrass
metrics~Course weather~Wind=12 mph;Temperature=76°F;Humidity=62%
map~Signature hole 7~Par=3;Length=178 yd;Hazard=Front bunker
metrics~Hardest hole~Hole=14;Par=4;Average=4.42
metrics~Easiest hole~Hole=8;Par=5;Average=4.53
map~Hole 12 preview~Par=4;Length=465 yd;Green=Elevated
progress~Hole 14 difficulty~Difficulty=91
surface~Green surface (synthetic)~Slope=2.8%;Width=32 yd;Depth=28 yd
map~Sunday pin placement~Pin=Back right;Front edge=24 yd;Side edge=6 yd`,
`table~Round 3 leaderboard (sample)~Alex Fairway=-12;Jamie Park=-10;Jordan Ellis=-8;Casey Reed=-6
carousel~Scoring ticker (sample)~Alex Fairway=-12;Jamie Park=-10;Jordan Ellis=-8;Casey Reed=-6
metrics~Alex Fairway scoring position~Position=1;Score=-12;Thru=16
flight~Shot 2 on hole 14~Carry=315 yd;Apex=127 ft;Spin=2692 rpm
probability~Win probability (sample)~Alex=35;Jamie=25;Jordan=20;Other=20
probability~Next hole outcomes~Birdie=24;Par=65;Bogey+=11
range~Projected finish~Best=2;Central=8;Worst=24
range~Cut snapshot~Low=-3;Central=-1;High=1
chart~Round SG cumulative~H1=0.2;H2=0.5;H3=0.1;H4=0.8;H5=1.0
metrics~Caddy Zone scoreboard~Actual=8.5 pts;Expected=6.0 pts;Difference=+2.5 pts
metrics~Tournament status~Round=3;Status=In progress;Players on course=78
table~Round scorecard~1=4;2=3;3=3;4=4;5=4;6=4;7=3;8=4;9=4
metrics~Sample weather conditions~Wind=12 mph NW;Temp=76°F;Humidity=62%
metrics~Field scoring average~Round=70.8;Par=72;Differential=-1.2
table~Leaderboard movement~Alex Fairway=+2 places;Jamie Park=-1 place;Jordan Ellis=+4 places
metrics~Shot specifications~Ball speed=182 mph;Carry=315 yd;Spin=2692 rpm;Apex=127 ft`,
`metrics~Driving distance~Field=298.4 yd;Prior=294.3 yd
metrics~Approach proximity~Average=18.2 ft;Band=150–175 yd
metrics~Tour sample averages~Scoring=71.1;FIR=62%;GIR=66%
progress~Distance percentile~Percentile=92
table~Top performers (sample)~Alex=+2.4;Jamie=+2.1;Jordan=+1.8;Casey=+1.5;Taylor=+1.2
metrics~SG approach leader~Player=Alex Fairway;SG/round=+1.2
chart~SG performance trend~R1=0.6;R2=1.2;R3=0.9;R4=1.8;R5=1.5;R6=2.2;R7=2.6
progress~Overall rating~Rating=94
metrics~Strokes gained breakdown~OTT=+0.6;APP=+1.2;ARG=+0.3;PUTT=+0.4
chart~Score frequency (rounds)~67=2;68=5;69=8;70=12;71=9;72=5;73=3
table~Performance comparison~Driving=315 / 298 yd;Proximity=18 / 22 ft;SG total=+2.5 / 0
chart~Historical benchmark (sample)~2023=71.4;2024=71.2;2025=70.9;2026=70.8
metrics~Record tracker~Best round=61;Benchmark=63;Difference=-2
metrics~Season statistics~Rounds=48;Wins=3;Top 10=8
metrics~Career statistics~Rounds=410;Wins=9;Top 10=38
metrics~Consistency~Std dev=2.1 strokes;IQR=3 strokes;Rounds=48
progress~Sample coverage~Coverage percent=92
chart~Correlation example (paired samples)~A=0.1;B=0.22;C=0.38;D=0.48;E=0.62`,
`radar~Player game-style attributes~Power=96;Accuracy=87;Approach=95;Putting=89
radar~Attribute radar~Power=96;Accuracy=87;Approach=95;Recovery=83;Putting=89
flight~Natural draw (illustrative)~Carry=310 yd;Apex=120 ft;Curve=12 yd left
flight~3D flight projection (rotatable)~Carry=315 yd;Apex=127 ft;Curve=8 yd
flight~Shot tracer~Carry=315 yd;Apex=127 ft;Spin=2692 rpm
map~Shot spray distribution~Shots=13;Cohort=Fixture
map~Caddy Zone target~Green points=2;Yellow points=0.5;Map=Illustrative
surface~3D green projection~Slope=2.8%;Speed=10.5 ft;Surface=Synthetic mesh
map~Putting break schematic~Start=18 ft;Break=9 in right;Slope=2.8%
surface~Green contour projection~Contour interval=0.25 ft;Slope=2.8%
chart~Shot evolution (carry yards)~Jan=295;Feb=301;Mar=306;Apr=310;May=315
map~Course architecture blueprint~Par=4;Hazard=Left bunker;Map=Not to scale
chart~Hole elevation (ft)~Tee=0;100 yd=12;200 yd=25;300 yd=11;Green=6
chart~Career trajectory (rating)~2023=72;2024=80;2025=87;2026=94
range~Potential range~Floor=74;Central=84;Ceiling=93
map~Country strength (sample; schematic)~USA=92;KOR=85;AUS=80;CAN=78
radar~Player–course compatibility~Driving fit=84;Approach fit=95;Recovery fit=79;Putting fit=87
chart~Tournament simulation frequency (sample)~Top 5=24;6–10=18;11–20=25;21+=33
table~Risk vs reward~Aggressive=Birdie 32% / bogey 18%;Conservative=Birdie 18% / bogey 8%
map~Optimal shot target (sample)~Target=Center right;Carry=280 yd;Risk=Moderate`,
`table~World ranking (sample)~Alex Fairway=1;Jamie Park=2;Jordan Ellis=3;Casey Reed=4;Taylor Finch=5;Robin Shore=6;Sam Ridge=7;Drew Lake=8;Ari Green=9;Morgan Hill=10
table~GolfDB+ ratings~Alex Fairway=94;Jamie Park=91;Jordan Ellis=88
table~FedEx Cup standings (sample)~Alex=1850 pts;Jamie=1720 pts;Jordan=1410 pts
table~Power rankings~Alex=94;Jamie=91;Jordan=88;Casey=86
table~Rookie rankings~Casey=86;Robin=82;Drew=79
table~Prospect rankings~Jordan=88;Ari=82;Morgan=80
table~Amateur rankings~Ari=1;Morgan=2;Robin=3
table~Course difficulty rankings~Harbor Dunes=86;Ridge Park=81;Prairie=76
table~Hole difficulty rankings~Harbor 14=91;Ridge 7=89;Prairie 9=86
table~Event prestige rankings~Coastal=78;Ridge=74;Lakeside=71
table~Fame rankings (sample)~Alex=82;Jamie=76;Jordan=65
table~Country strength~USA=92;KOR=85;AUS=80;CAN=78
table~Season wins~Alex=3;Jamie=2;Jordan=1
table~All-time sample leaders~Alex=9 wins;Jamie=6 wins;Jordan=4 wins
table~Ranking movement~Alex=+2;Jamie=-1;Jordan=+4
table~Weekly performance~Alex=+2.5 SG;Jamie=+1.8 SG;Jordan=+1.2 SG`,
`probability~Tournament prediction~Alex=35;Jamie=25;Jordan=20;Other=20
probability~Player forecast~Win=8;Top 5=24;Top 10=42;Top 20=67;Make cut=91
range~Round scoring prediction~Low=66;Central=70;High=74
range~Projected tournament score~Low=-18;Central=-12;High=-4
probability~Win probability~Alex=35;Jamie=25;Jordan=20;Other=20
probability~Top ten probability~Alex=42;Jamie=38;Jordan=30
probability~Make cut probability~Alex=91;Jamie=88;Jordan=82
range~Player floor and ceiling~Floor=74;Central=84;Ceiling=93
range~Three-year potential~Floor=72;Central=85;Ceiling=94
chart~Career projected rating~2027=85;2028=89;2029=92
progress~Forecast reliability (illustrative)~Reliability=76
metrics~Expected strokes~Start=3.8;End=2.4;Expected SG=+0.4
metrics~Weather impact (sample)~Wind=12 mph;Adjusted score=+0.3 strokes
radar~Player-course fit~Driving=84;Approach=95;Recovery=79;Putting=87
metrics~Caddy Zone forecast~Expected=6.0 pts;Actual=8.5 pts;Difference=+2.5 pts
metrics~Model validation example~Brier=0.17;RMSE=1.8;Holdout=20 events`,
`article~Measuring approach quality~Excerpt=Compare proximity by lie and distance before drawing conclusions.
article~Tournament update~Excerpt=Sample editorial headline: play resumes after weather.
carousel~Latest news~Story 1=Round 2 weather delay;Story 2=Schedule update;Story 3=Research release
carousel~Player news~Story 1=Alex reaches milestone;Story 2=Jamie prepares for next event
carousel~Tournament desk~Story 1=Opening round preview;Story 2=Field announced
article~Research article~Excerpt=Building a reproducible expected strokes baseline.
article~Statistical insight~Excerpt=Separate cohorts for zone generation and validation.
article~Did you know?~Excerpt=Strokes gained compares expected strokes before and after a shot.
article~Historical golf moment (fictional)~Excerpt=A sample player wins a championship in a playoff.
article~On this day (fictional)~Excerpt=An example tournament sets a new scoring record.
article~Weekly recap~Excerpt=Sample recap: Alex leads after three rounds and Jamie closes with 65.
article~Featured study~Excerpt=Approach proximity conditional on start distance.
article~Analyst commentary~Excerpt=Consider coverage and uncertainty before comparing players.
banner~Editorial spotlight~Headline=Why shot quality matters`,
`calculator~Strokes gained formula~Start=3.8;End=2.4;Cost=1
article~Metric explanation~Excerpt=FIR is the share of eligible tee shots finishing in the fairway.
article~Research finding (sample)~Excerpt=Compare shot outcomes in matched distance bands.
table~Baseline comparison~150–175 yd=18 ft;175–200 yd=22 ft;200–225 yd=28 ft
article~Methodology~Excerpt=Use separate training and holdout events with frozen baseline versions.
article~Research topic spotlight~Excerpt=Investigate how green slope relates to putting make rates.
article~Model explanation~Excerpt=Caddy Zone assigns points to predefined spatial target areas.
metrics~Experiment results (sample)~Training=1000 shots;Holdout=200 shots;RMSE=1.8
table~Validation report (sample)~Unit tests=Pass;Holdout=Pending;Calibration=Pending
progress~Data coverage~Coverage percent=92
calculator~Interactive SG calculator~Start=3.8;End=2.4;Cost=1
progress~Research progress~Completion percent=65
article~Source reference~Excerpt=GolfDB+ sample data source record; verify rights and provenance before use.
article~Glossary~Excerpt=Percentile: the value below which a given proportion of observations falls.`,
`profile~Research membership~Access=Model documentation;Price=Not configured
banner~Premium feature spotlight~Feature=Advanced spatial analytics
banner~Subscription upgrade~Offer=Sample tier comparison;Status=No purchase
banner~Free trial preview~Offer=Not active;Status=Demonstration
profile~API product~Access=Authorized clients;Contract=OpenAPI
metrics~API usage (sample)~Requests=1200;Quota=5000;Errors=2
article~Newsletter preview~Excerpt=Example signup block; no address submitted.
article~Testimonial placeholder~Excerpt=No real endorsement; customer quote requires permission.
table~Feature comparison~Research=Catalog;Pro=Advanced views;API=Authorized contracts
article~Product demonstration~Excerpt=Explore the gallery and compose a page with fixture data.
profile~Partner spotlight~Partner=Example Partner;Status=Fictional
banner~Sponsored content~Disclosure=Sample advertising placeholder
banner~Early access~Status=Waitlist not connected
banner~New feature~Feature=Component Asset Studio`,
`carousel~Player collection~Alex=94;Jamie=91;Jordan=88;Casey=86
carousel~Tournament collection~Coastal=July;Ridge=August;Lakeside=September
carousel~Course collection~Harbor Dunes=7350 yd;Ridge Park=7100 yd;Lakeside=7200 yd
carousel~Featured models~Caddy Zone=Spatial;Weather Tracker=Environmental;Season Performance=Player
carousel~Weekly highlights~Alex=Low round 65;Jamie=Eagle;Jordan=Top 10
carousel~Best shots~Shot A=Approach 2 ft;Shot B=Drive 342 yd;Shot C=Putt 38 ft
carousel~Longest drives~Alex=342 yd;Jordan=335 yd;Jamie=322 yd
carousel~Closest approaches~Jamie=2 ft;Alex=3 ft;Casey=4 ft
carousel~Longest putts~Jamie=38 ft;Casey=34 ft;Jordan=28 ft
carousel~Best rounds~Alex=61;Jamie=63;Jordan=64
carousel~Career milestones~Alex=9 wins;Jamie=100 starts;Jordan=First title
carousel~Rising stars~Casey=Rookie;Robin=Prospect;Ari=Amateur
carousel~Legends collection (fictional)~Taylor Finch=18 wins;Robin Shore=12 wins
carousel~Major champions (fictional)~Alex=2 titles;Jamie=1 title;Jordan=1 title
carousel~Historic performances (fictional)~Alex=61 round;Jamie=-22 total;Jordan=7 stroke margin
carousel~Season awards (fictional)~Player of year=Alex;Rookie=Casey;Breakout=Jordan`
] as const;

export type AssetPayload={headline:string; values:{label:string;value:string}[]};
export type AssetSpec={kind:VisualKind; payload:AssetPayload};
export const specifications:Record<string,AssetSpec>=Object.fromEntries(descriptions.flatMap((family,i)=>family.split('\n').map((line,j)=>{
 const [kind,headline,fields]=line.split('~');
 const id='CA-'+String(i+1).padStart(2,'0')+'.'+String(j+1).padStart(2,'0');
 return [id,{kind:kind as VisualKind,payload:{headline,values:fields.split(';').map(field=>{const at=field.indexOf('=');return {label:field.slice(0,at),value:field.slice(at+1)}})}}];
})));
