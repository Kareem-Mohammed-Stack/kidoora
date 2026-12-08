const L=require('../tools/mk');
L.build({handle:'kids-firefighter',
 badge:'6 wooden role-play waist bags',
 benefits:[['hand','Wooden tool set in a waist bag'],['smile','6 careers to role-play'],['move','Compact, 24 x 15 x 6 cm, 0.4 kg'],['shield','Listed as meeting CPC and CE standards']],
 sections:[
  L.hero({layout:'centered',color_scheme:'accent-1',eyebrow:'Career role-play sets',heading:'Strap on the bag and start the shift',text:'Each wooden set packs the tools of a different job into a waist bag, so children can play doctor, police officer, hairdresser, repairman, firefighter or barber, indoors or out.',cta_label:'Choose a career',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Six waist bags in pink, blue, gray and black laid out with wooden doctor, police, barber, repair and firefighter toys'},[['6','careers'],['4-6','recommended age']]),
  L.it({image_position:'left',media_style:'framed',color_scheme:'background-1',eyebrow:'Firefighter',heading:'Axe, extinguisher and radio, ready for the call',text:'The firefighter bag holds wooden pretend tools. Product photos show a fire extinguisher, an axe, a radio and a compass beside the belt.',cta_label:'Choose a career',product_image_index:7,image_alt:'Gray waist bag with wooden toy fire extinguisher, axe, radio and compass'},['Wooden pretend tools','Waist bag for carrying small parts','Indoor or outdoor role-play']),
  L.it({image_position:'right',media_style:'framed',color_scheme:'inverse',eyebrow:'Barber and hairdresser',heading:'A salon in a bag: comb, scissors and hair dryer',text:'The barber bag (blue) and hairdresser bag (pink) hold wooden grooming props. The photo shows a comb, scissors, a clipper and a hair dryer around the bag.',cta_label:'Choose a career',product_image_index:8,image_alt:'Blue waist bag with wooden toy combs, scissors, hair dryer and clipper laid out in front'},['Barber waist bag in blue','Hairdresser waist bag in pink','Wood construction']),
  L.specs({layout:'reverse',color_scheme:'background-1',specs_heading:'Set details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Careers and standards'},[
   ['Dimensions','24 x 15 x 6 cm'],['Weight','0.4 kg'],['Material','Wood'],['Recommended age','4-6 years'],['Packaging','Color box'],['In the box','1 waist bag, 1 toy accessories set']],
   ['Doctor','Police officer','Hairdresser (pink)','Repairman','Firefighter','Barber (blue)','The manufacturer lists the product as complying with CPC and CE standards.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Role-play questions',cta_scheme:'scheme-black',cta_heading:'Which job will they pick?',cta_text:'Choose a career set and add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose a career'},[
   ['Which careers are available?','Doctor, police officer, hairdresser, repairman, firefighter and barber.'],
   ['What is it made of?','Wood, with a waist bag for carrying the pieces.'],
   ['What age is it for?','The manufacturer lists children aged 4 to 6.'],
   ['How big is the set?','24 x 15 x 6 cm and about 0.4 kg.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
