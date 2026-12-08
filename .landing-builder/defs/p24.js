const L=require('../tools/mk');
L.build({handle:'educational-magnetic',
 badge:'20, 40 or 80 cubes · tin, apple or bag',
 benefits:[['puzzle','Cubes printed with letters and numbers'],['layers','Magnetic cubes snap together in 3D'],['box','20 to 80 pieces, tin, apple or bag'],['shield','Durable plastic with a matte finish']],
 sections:[
  L.feat({style:'rows',columns:'2',color_scheme:'background-1',eyebrow:'Snap, stack, spell',heading:'Letters, numbers and magnets in one set of cubes'},[
   ['layers','Magnetic construction','Magnets let the cubes snap together for 3D builds and stable structures.'],
   ['puzzle','English letters and numbers','Printed cubes support learning the alphabet, counting and basic math.'],
   ['hand','Fine motor and spatial skills','Building supports hand-eye coordination, spatial awareness and logical thinking.'],
   ['box','Storage choices','Choose a tin box, an apple-shaped bucket or a lightweight bag.']]),
  L.hero({layout:'split',color_scheme:'inverse',eyebrow:'STEM learning toy',heading:'Spell CAT, build a tower, solve a sum',text:'Square plastic cubes in bright, translucent colors carry English letters and numbers. They snap together with magnets, so words, equations and structures all start with the same blocks.',cta_label:'Choose your pack',note:'Specifications are provided by the manufacturer.',product_image_index:8,image_alt:'Pyramid of translucent magnetic cubes in bright colors printed with the letters A to O on a sunlit shelf'},[['5','pack options'],['14+','listed age'],['Matte','surface finish']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'accent-2',eyebrow:'Apple bucket',heading:'A big red apple that holds the whole set',text:'The apple-shaped packs come in 40 or 80 pieces and double as a storage bucket. The tin box and bag packs are easier to take along when you travel.',cta_label:'Choose your pack',product_image_index:0,image_alt:'Child reaching into a large red apple-shaped bucket filled with magnetic number and letter cubes'},['40 pieces: tin box, apple pack or bag','80 pieces: apple pack','20 pieces: random mix of 8 colors']),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Block details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Product type','Magnetic building blocks / educational toy'],['Material','Plastic'],['Shape','Square cubes'],['Print','English letters and numbers'],['Finish','Matte'],['Magnetic strength','Standard magnetism'],['Recommended age','14 years and above'],['In the box','Magnetic blocks (20, 40 or 80) with a tin box, apple pack, bag or random color pack']],
   ['Pick your pack in the Color option.','Packaging styles are tin box, apple shape, bag and random color pack.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Block questions',cta_scheme:'accent-1',cta_heading:'Choose your cubes',cta_text:'Pick a piece count and pack style, then add the set to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your pack'},[
   ['How many cubes are in a set?','20, 40 or 80, depending on the pack you choose.'],
   ['What is printed on the cubes?','English letters and numbers.'],
   ['What are the packaging options?','A tin box, an apple-shaped bucket, a bag, or a random 8-color pack.'],
   ['What age is it listed for?','The manufacturer lists 14 years and above.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
