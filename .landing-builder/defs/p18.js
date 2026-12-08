const L=require('../tools/mk');
L.build({handle:'cute-cartoon-dinosaur',
 badge:'7 dinosaur colors · battery powered',
 benefits:[['light','Soft 4.5W glow in a dino shape'],['bed','Gentle light for bedtime stories'],['zap','Battery powered, no cord needed'],['clock','About 70 hours average service life']],
 sections:[
  L.hero({layout:'split',color_scheme:'background-2',eyebrow:'Dinosaur night light',heading:'A little dinosaur that lights up the bedroom',text:'Choose a round baby dragon or a long-necked dinosaur in a glowing color. The soft vinyl shell gives off a gentle light for bedtime stories, nursing or a cozy corner.',cta_label:'Choose your dinosaur',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Three glowing baby dragon night lights in pink, blue and yellow on a dark textured surface'},[['4.5 W','light source'],['105 mm','overall size'],['7','color and style options']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'inverse',eyebrow:'Long neck dragon',heading:'Pick the long-necked one for a taller silhouette',text:'The Long Neck Dragon comes in blue, pink, white and yellow. The Baby Dragon comes in blue, pink and yellow. Both are cartoon-style shapes meant to feel warm and playful.',cta_label:'Choose your dinosaur',product_image_index:8,image_alt:'Long-necked dinosaur night light glowing cyan on a dark fabric surface'},['Baby Dragon: blue, pink, yellow','Long Neck Dragon: blue, pink, white, yellow','Cartoon animal shape']),
  L.feat({style:'rows',columns:'2',color_scheme:'background-1',eyebrow:'Simple and soft',heading:'Light that stays out of the way'},[
   ['light','Gentle glow','The vinyl lampshade is described as emitting a gentle light that is easy on the eyes.'],
   ['zap','Cord-free','Battery operation lets you place it anywhere in the room without a nearby outlet.'],
   ['check','Toggle switch','An easy toggle switch turns the light on or off.'],
   ['shield','Vinyl (PVC) shade','Described as durable and non-toxic.']]),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Night light details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Product type','Night light / atmosphere lamp'],['Lampshade material','Vinyl (PVC)'],['Light source power','4.5 W'],['Power supply','Battery'],['Switch','Toggle'],['Average service life','70 hours'],['Overall dimension','105 mm'],['In the box','1 night light']],
   ['Pick your shape and color in the Light Color option.','Battery details are not listed on the product page.']),
  L.faq({faq_scheme:'background-1',faq_heading:'Night light questions',cta_scheme:'accent-1',cta_heading:'Bring a glowing dino home',cta_text:'Choose a color and shape, then add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your dinosaur'},[
   ['How is it powered?','It runs on batteries, so it does not need an outlet.'],
   ['How do I switch it on?','It has a simple toggle switch.'],
   ['How long does it last?','The manufacturer lists an average service life of 70 hours.'],
   ['What colors are available?','Baby Dragon in blue, pink or yellow. Long Neck Dragon in blue, pink, white or yellow.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
