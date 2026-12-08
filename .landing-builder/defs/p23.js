const L=require('../tools/mk');
L.build({handle:'duck-bubble-bath',
 badge:'200 ml per box · 1, 2 or 3 box sets',
 benefits:[['droplet','Turns water into a snow-like texture'],['hand','Soft, foamy squeezing and kneading'],['box','200 ml per box, 1 to 3 boxes'],['smile','Listed for ages 7 to 14']],
 sections:[
  L.hero({layout:'split',color_scheme:'scheme-64a2b88c-c634-4339-8359-e0e748086a7e',eyebrow:'Foaming slime',heading:'Add water and watch a duck bubble bath appear',text:'This clay-based slime has a special formula that turns water into a snow-like texture, creating a bubble bath look. Squeeze, knead and shape it, then choose one, two or three boxes.',cta_label:'Choose your set',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Blue duck bubble bath slime tubs with a yellow duck on the label, held up to the camera'},[['200 ml','per box'],['1-3','boxes per set'],['7-14','recommended age']]),
  L.feat({style:'rows',columns:'3',color_scheme:'background-1',eyebrow:'Soft and foamy',heading:'A different kind of slime'},[
   ['droplet','Water transformation','A special formula turns water into snow-like texture for a magical bubble bath effect.'],
   ['hand','Squeeze and knead','The soft, foamy texture is made for decompression-style play.'],
   ['puzzle','Skill support','Play supports intellectual development, hand-eye coordination, grip strength and sensory perception.']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'accent-2',eyebrow:'Stretch it',heading:'Light blue slime with plenty of stretch',text:'Product photos show the slime stretching between two hands and filling a tub with foam. Choose a single box, a 2-box set or a 3-box set.',cta_label:'Choose your set',product_image_index:2,image_alt:'Hands stretching light blue foamy slime above an open duck-themed slime tub'},['Clay-based plasticine material','White box packaging','Single, 2-box or 3-box sets']),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Slime details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Product type','Slime / decompression toy'],['Volume','200 ml per unit'],['Material','Plasticine (clay-based)'],['Recommended age','7-14 years'],['Packaging','White box'],['In the box','1 slime bottle per box']],
   ['Pick 1, 2 or 3 boxes in the Specification option.','The capacity listed is 200 ml per box.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Slime questions',cta_scheme:'scheme-black',cta_heading:'Make a bubble bath of your own',cta_text:'Choose your set size and add the slime to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your set'},[
   ['How much slime is in a box?','200 ml per box.'],
   ['What is it made from?','Plasticine, a clay-based material.'],
   ['What age is it for?','The manufacturer lists ages 7 to 14.'],
   ['Can I buy more than one box?','Yes. Sets of 1, 2 or 3 boxes are available in the selector.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
