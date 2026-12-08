const L=require('../tools/mk');
L.build({handle:'inflatable-pool-toy',
 badge:'Cross or cactus · 4 rings included',
 benefits:[['umbrella','Ring toss for pool and backyard'],['move','Inflates and deflates for easy storage'],['sun','Bright cross or cactus shape'],['shield','PVC with a repair patch included']],
 sections:[
  L.it({image_position:'left',media_style:'framed',color_scheme:'inverse',eyebrow:'Cross ring toss',heading:'Toss four rings onto a floating blue cross',text:'The cross style comes with four rings to throw at its colorful posts. It floats on the water, packs down flat and is made for pool days and backyard parties.',cta_label:'Choose your style',product_image_index:2,image_alt:'Blue inflatable cross with orange, red, yellow and blue posts and four colored rings on a white cloth'}),
  L.feat({style:'rows',columns:'2',color_scheme:'background-1',eyebrow:'Made for water play',heading:'Light, bright and easy to pack away'},[
   ['move','Inflatable and portable','Lightweight PVC is easy to inflate and deflate for storage and travel.'],
   ['sun','Vivid look','Bright colors and fun shapes, a cross or a cactus, add visual appeal.'],
   ['shield','Durable PVC','Made from PVC that resists wear and tear.'],
   ['home','Pool or backyard','Suitable for both pool and backyard play at parties and family activities.']]),
  L.hero({layout:'reverse',color_scheme:'accent-2',eyebrow:'Cactus ring toss',heading:'Or choose a 63 cm cactus with a 30 cm base',text:'The cactus option stands about 63 cm tall on a round base about 30 cm across, with four rings to toss over its arms. Both styles come with a repair patch.',cta_label:'Choose your style',note:'Specifications are provided by the manufacturer.',product_image_index:3,image_alt:'Green inflatable cactus with pink flowers on a round base, with three colored rings hanging on its arms'},[['63 cm','cactus height'],['4','rings included']]),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Set details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','PVC'],['Styles','A cross + four circles, or a cactus + four circles'],['Cactus size','About 63 cm tall, 30 cm base diameter (product photo)'],['Packaging','OPP bag'],['In the box','1 inflatable cross or cactus, 4 inflatable rings, 1 repair patch']],
   ['The product photos also show other inflatables in a pool scene. The packing list covers the cross or cactus, four rings and a repair patch.','Choose cross or cactus in the Style option.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Pool toy questions',cta_scheme:'scheme-black',cta_heading:'Make a splash',cta_text:'Pick the cross or the cactus and add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your style'},[
   ['What is included?','One inflatable cross or cactus, four inflatable rings and a repair patch.'],
   ['Does the set include the basketball hoop shown in some photos?','The packing list does not mention a hoop, so please rely on the packing list above.'],
   ['What is it made of?','PVC.'],
   ['Where can I use it?','In a pool or in the backyard.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
