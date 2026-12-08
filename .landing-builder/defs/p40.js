const L=require('../tools/mk');
L.build({handle:'rainbow-unicorn',
 badge:'5 color blends · 165 g bottle',
 benefits:[['sparkles','5 color blends to choose from'],['hand','Clay-based sensory slime'],['shield','Low-boron formula for kids'],['box','11 x 8 cm bottle, 165 g']],
 sections:[
  L.it({image_position:'right',media_style:'framed',color_scheme:'accent-1',eyebrow:'Color sand slime',heading:'A rainbow of clay slime in a unicorn bottle',text:'The slime is clay-based and blends several colors, like pink, purple and blue, in one bottle. The product photos show it stretching and flowing from a unicorn-labeled jar.',cta_label:'Choose your colors',product_image_index:0,image_alt:'Purple and blue slime stretching out of a clear unicorn-labeled slime bottle'},['Made of clay','Low-boron formula','White box packaging']),
  L.hero({layout:'centered',color_scheme:'inverse',eyebrow:'Five blends',heading:'Pick pink-purple-blue, yellow-purple-blue or even coffee',text:'The selector lists five color blends: pink purple blue, yellow purple blue, pink yellow green, pink white purple and coffee. Each bottle is about 11 x 8 cm and weighs 165 g.',cta_label:'Choose your colors',note:'Specifications are provided by the manufacturer.',product_image_index:3,image_alt:'Three slime bottles with purple caps and unicorn labels in blue and pink swirled slime'},[['5','color blends'],['165 g','per bottle']]),
  L.feat({style:'cards',columns:'2',color_scheme:'background-1',eyebrow:'Playtime',heading:'Creative, sensory and sociable'},[
   ['sparkles','Vibrant colors','Unicorn-inspired color options for creative play.'],
   ['hand','Sensory stimulation','Enhances tactile and visual stimulation while kids stretch and squish.'],
   ['shield','Low boron','A low-boron formula described as safer for kids play.'],
   ['heart','Play together','Great for parent-child bonding and group activities.']]),
  L.specs({layout:'split',color_scheme:'accent-2',specs_heading:'Slime details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Clay'],['Size','11 x 8 cm'],['Weight','165 g'],['Colors','Pink purple blue, yellow purple blue, pink yellow green, pink white purple, coffee'],['Packaging','White box'],['In the box','1 rainbow unicorn color sand slime']],
   ['Choose your blend in the Specifications option.','Product photos also show display boxes of several bottles. This listing is for one bottle.']),
  L.faq({faq_scheme:'background-1',faq_heading:'Slime questions',cta_scheme:'scheme-black',cta_heading:'Choose a blend to play with',cta_text:'Pick a color blend and add the slime to your cart.',show_price:true,cta_label:'Choose your colors'},[
   ['How big is the bottle?','About 11 x 8 cm, weighing 165 g.'],
   ['What is it made of?','Clay.'],
   ['What is the low-boron formula?','The manufacturer lists a low-boron formula that it describes as safer for kids play.'],
   ['How many bottles do I get?','One. The photos that show display boxes are for reference only.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
