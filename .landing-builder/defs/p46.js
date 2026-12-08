const L=require('../tools/mk');
L.build({handle:'wooden-diy-assembly',
 badge:'Glue-free wooden drone kit',
 benefits:[['zap','One-click takeoff and landing'],['shield','Collision power-off protection'],['light','Night navigation lights'],['battery','1 to 4 battery sets per package']],
 sections:[
  L.hero({layout:'centered',color_scheme:'scheme-black',eyebrow:'Wooden drone kit',heading:'Snap a wooden drone together, then fly it',text:'Build the frame from wooden blocks, then take off with a single click. The drone includes fixed-height hover, stunt rolls and night lights, and is listed with HD aerial photography.',cta_label:'Get the kit',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Wooden quadcopter drone with four ring frames and small black propellers on a white background'},[['4','channels'],['120 m','listed max altitude'],['<30 cm','size']]),
  L.steps({layout:'timeline',color_scheme:'background-1',eyebrow:'From box to sky',heading:'Build it, charge it, launch it'},[
   ['Snap the blocks together','The product photos show glue-free, snap-fit assembly. Follow the instruction manual and no glue is needed.'],
   ['Charge the battery','Use the included charging cable. Low-battery reminders let you know when to recharge.'],
   ['Take off with one click','One-click takeoff and landing, fixed-height hovering and a one-click stunt roll keep control simple.']]),
  L.feat({style:'solid',columns:'3',color_scheme:'inverse',eyebrow:'Flight features',heading:'Built to be easy to fly'},[
   ['shield','Collision power-off','The motors stop on impact to help protect the drone and prevent damage.'],
   ['light','Night lights','Navigation lights improve visibility for flying in low light.'],
   ['battery','Battery options','Choose 1 to 4 battery sets for longer play time.']]),
  L.specs({layout:'reverse',color_scheme:'background-1',specs_heading:'Drone details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Wooden blocks and plastic components'],['Size','Below 30 cm'],['Max flight altitude','120 m (listed)'],['Control','Handle remote control via infrared connection'],['Channels','4'],['Features','One-click takeoff and landing, one-click stunt roll, fixed height, collision power-off, night light'],['Packaging','English packaging (this listing)'],['In the box','1 drone body, 1 remote controller, 1 set of wooden building blocks, 1 to 4 batteries, 1 charging cable, 1 instruction manual']],
   ['The overview mentions HD aerial photography, but the packing list does not list a separate camera.','Battery count depends on the configuration you order.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Drone questions',cta_scheme:'accent-1',cta_heading:'Build a drone this weekend',cta_text:'Add the wooden drone kit to your cart.',show_price:true,cta_label:'Get the kit'},[
   ['Do I need glue or tools?','The product photos describe glue-free, snap-fit assembly. The instruction manual explains each step.'],
   ['Does it have a camera?','The overview mentions HD aerial photography, but the packing list does not show a separate camera, so please confirm before ordering.'],
   ['How is it controlled?','With a handle remote controller using an infrared connection.'],
   ['What is included?','A drone body, a remote controller, a set of wooden building blocks, batteries, a charging cable and an instruction manual.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
