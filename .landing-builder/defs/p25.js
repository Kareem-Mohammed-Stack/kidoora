const L=require('../tools/mk');
L.build({handle:'electric-paper-airplane',
 badge:'Power set for paper airplanes · 4-channel remote',
 benefits:[['zap','Motor module with 2 propellers'],['remote','4-channel handle remote controller'],['battery','Battery pack and charging cable included'],['puzzle','Fold your own paper airplane designs']],
 sections:[
  L.hero({layout:'centered',color_scheme:'scheme-black',eyebrow:'Electric paper airplane kit',heading:'Fold a paper plane, add power, fly it by remote',text:'This is the power component set for a paper airplane you assemble yourself. Fold your design, attach the motor module and steer it with the 4-channel remote.',cta_label:'Get the kit',note:'Specifications are provided by the manufacturer. The paper airplane itself is folded by you.',product_image_index:2,image_alt:'White paper airplane fitted with a black motor frame and small wheels on a wooden table'},[['4','channels'],['<250 g','takeoff weight'],['14+','recommended age']]),
  L.steps({layout:'columns',color_scheme:'background-1',eyebrow:'How it goes together',heading:'Four stages from paper to flight'},[
   ['Fold your plane','Make a lightweight paper airplane yourself. Takeoff weight should stay under 250 g.'],
   ['Add the power set','The motor module and 2 propellers fit onto your paper airplane.'],
   ['Charge the battery','Use the included charging cable to power the battery pack.'],
   ['Fly by remote','Steer with the 4-channel handle remote controller.']]),
  L.feat({style:'rows',columns:'2',color_scheme:'accent-2',eyebrow:'Aviation basics',heading:'A hands-on way to explore flight'},[
   ['puzzle','DIY assembly','Building the plane yourself fosters hands-on skills and creativity.'],
   ['sparkles','STEM learning','Promotes an interest in aviation mechanics and intellectual development.'],
   ['remote','Stable control','A 4-channel handle remote supports intuitive flight management.'],
   ['heart','Family project','Shared assembly and flying encourage parent-child interaction.']]),
  L.it({image_position:'left',media_style:'framed',color_scheme:'background-1',eyebrow:'Many body types',heading:'One power set, countless folded designs',text:'Because the plane is made of paper, you choose the shape. The product photos show folded wings and different body types on the same power frame.',cta_label:'Get the kit',product_image_index:3,image_alt:'White folded paper airplane with a black wheeled power frame on a wooden table next to another folded plane'},['Compatible with lightweight paper airplanes','Power frame under 30 cm','Listed maximum flight altitude up to 120 m']),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Power set details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Type','Electric paper airplane power component set'],['Control','Handle remote control, 4 channels'],['Size','Less than 30 cm'],['Takeoff weight capacity','Under 250 g'],['Maximum flight altitude','Up to 120 m (listed)'],['Recommended age','14 years and up'],['Packaging','Color box'],['In the box','1 motor module, 2 propellers, 1 battery pack, 1 remote controller, 1 charging cable, 1 instruction manual']],
   ['You fold the paper airplane yourself. A folded plane is not part of the packing list.','Keep your plane light to stay within the 250 g takeoff weight.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Flight questions',cta_scheme:'accent-1',cta_heading:'Give your paper plane a motor',cta_text:'Add the electric power set to your cart.',show_price:true,cta_label:'Get the kit'},[
   ['Does the kit include the paper airplane?','No. The packing list covers the power parts, remote and cable. You fold the plane yourself.'],
   ['What is in the box?','A motor module, 2 propellers, a battery pack, a remote controller, a charging cable and an instruction manual.'],
   ['How heavy can the plane be?','The listing gives a takeoff weight capacity under 250 g.'],
   ['What age is it for?','The manufacturer recommends 14 years and up.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
