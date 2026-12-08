const L=require('../tools/mk');
L.build({handle:'mini-color-stack',
 badge:'Pocket-size stacking game',
 benefits:[['move','Travel-size case for on-the-go play'],['eye','Color recognition and logic practice'],['puzzle','Stacking challenge for kids and adults'],['box','Storage box and manual included']],
 sections:[
  L.it({image_position:'left',media_style:'framed',color_scheme:'inverse',eyebrow:'Mini color stack',heading:'A stacking challenge that fits in a pocket',text:'Colorful rods slide into a compact blue case that doubles as storage. It is made for car rides, camping and waiting rooms, and for friendly competition between kids and adults.',cta_label:'Get the game',product_image_index:2,image_alt:'Open aqua game case with a row of pink, yellow, green and blue stacking rods standing up'},['Compact travel case','Colorful stacking rods','Instruction manual included']),
  L.feat({style:'rows',columns:'2',color_scheme:'background-1',eyebrow:'Play anywhere',heading:'Small game, plenty to think about'},[
   ['move','Compact and portable','Ideal for travel, camping and on-the-go play without taking much space.'],
   ['eye','Color recognition','Matching colors helps children practice recognition and logical thinking.'],
   ['hand','Hand-eye coordination','The stacking mechanism asks for careful, steady hands.'],
   ['shield','Sturdy build','Made from sturdy artificial materials for frequent handling.']]),
  L.specs({layout:'split',color_scheme:'accent-2',specs_heading:'Game details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Type','Stacking challenge game'],['Material','Artificial material (plastic / composite)'],['Color theme','Multi-color'],['Set','1 set'],['In the box','Game pieces, 1 instruction manual, 1 storage box']],
   ['It plays well for both kids and adults.','Use the instruction manual for the rules.']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'background-1',faq_heading:'Game questions',cta_scheme:'scheme-black',cta_heading:'Take the challenge along',cta_text:'Add the mini color stack to your cart.',show_price:true,cta_label:'Get the game'},[
   ['What comes in the box?','Game pieces, an instruction manual and a storage box.'],
   ['Is it portable?','Yes. The compact size is made for travel and camping.'],
   ['Who can play?','Kids and adults. The listing describes it as competitive fun for both.']],L.POL),
  L.related()]});
