const L=require('../tools/mk');
L.build({handle:'dry-erase-math',
 badge:'Reusable sheet · 2 pens included',
 benefits:[['refresh','Dry-erase surface, use again and again'],['brush','2 pens included with each sheet'],['ruler','30.5 x 23 cm writing space'],['puzzle','Addition and subtraction practice']],
 sections:[
  L.it({image_position:'left',media_style:'framed',color_scheme:'accent-2',eyebrow:'Math practice',heading:'Write it, wipe it, work it out again',text:'This dry-erase sheet is built for children learning addition and subtraction. The product photos show place value and regrouping layouts with colored blocks to match each number.',cta_label:'Get the flash card',product_image_index:2,image_alt:'Woman and two children at a table using green dry-erase place-value cards with colored blocks'},['Reusable dry-erase surface','Place value and regrouping layouts shown','Two pens included']),
  L.hero({layout:'centered',color_scheme:'background-1',eyebrow:'Reusable flash card',heading:'One sheet for endless addition and subtraction practice',text:'The dry-erase surface can be written on and wiped clean for repeated practice, with no wasted paper. Each sheet comes with 2 pens, so it is ready to use out of the box.',cta_label:'Get the flash card',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Stack of green place-value dry-erase cards with a hand writing on one using a marker'},[['2','pens included'],['30.5 x 23 cm','sheet size']]),
  L.feat({style:'cards',columns:'3',color_scheme:'inverse',eyebrow:'What you get',heading:'Built for repeat practice'},[
   ['refresh','Reusable','Write and wipe repeatedly, so you do not waste paper.'],
   ['puzzle','Addition and subtraction','Designed to build foundational math skills in a fun, interactive way.'],
   ['ruler','Easy to carry','A 30.5 x 23 cm size gives writing room without being bulky for small hands.']]),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Flash card details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Size','30.5 x 23 cm'],['Material','ABS plastic'],['Craft','UV printing'],['Included','2 pens'],['In the box','1 dry-erase flash card, 2 pens']],
   ['This is a single sheet that includes 2 pens.','The photos show place-value and regrouping layouts.']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'background-1',faq_heading:'Flash card questions',cta_scheme:'accent-1',cta_heading:'Add a sheet to your math routine',cta_text:'Add the dry-erase flash card to your cart.',show_price:true,cta_label:'Get the flash card'},[
   ['Are pens included?','Yes. Each sheet includes 2 pens.'],
   ['Can it be reused?','Yes. The dry-erase surface can be wiped clean and used again.'],
   ['What does it teach?','Addition and subtraction.'],
   ['How big is it?','30.5 x 23 cm.']],L.POL),
  L.related()]});
