const L=require('../tools/mk');
L.build({handle:'kids-whack',
 badge:'7 characters · battery powered',
 benefits:[['target','Press-the-button quick push game'],['zap','Battery-powered handheld play'],['smile','7 characters: bear, rabbit, duck and more'],['puzzle','Builds reflexes and logical thinking']],
 sections:[
  L.it({image_position:'left',media_style:'framed',color_scheme:'accent-2',eyebrow:'Cute bunny',heading:'Press the light, beat the level',text:'Product photos label this as a quick push game console: press the button to pass the level. A bunny, bear, duck or other character sits on top of a panel of soft, bright buttons.',cta_label:'Choose your character',product_image_index:5,image_alt:'White game console with a bunny on top and a pink panel of green and magenta push buttons'},['Quick push game console','Battery-powered electric operation','Plastic and ABS body']),
  L.feat({style:'cards',columns:'4',color_scheme:'background-1',eyebrow:'Why kids reach for it',heading:'A quick game with a lot of tapping'},[
   ['hand','Hand-eye coordination','Whack-a-mole style play promotes coordination and quick reflexes.'],
   ['puzzle','Think it through','Playful challenges stimulate logical thinking and problem-solving.'],
   ['smile','Decompression fun','Decompressive entertainment to enjoy during playtime.'],
   ['zap','Battery-powered','Electric operation for convenient, mess-free use anywhere.']]),
  L.hero({layout:'centered',color_scheme:'inverse',eyebrow:'Seven characters',heading:'Pick a bear, bunny, duck, frog, panda or astronaut',text:'The color selector lists a cute bear, a rabbit, two yellow duck styles, an astronaut, a frog and a white panda. Each one has its own look.',cta_label:'Choose your character',note:'Specifications are provided by the manufacturer.',product_image_index:6,image_alt:'Yellow handheld game console with a duck on top and orange push buttons'},[['7','character options'],['7-14','recommended age']]),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Game details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Plastic / ABS'],['Power','Battery-powered'],['Recommended age','7-14 years'],['Themes','Cartoon animals and an astronaut'],['In the box','1 game machine']],
   ['Pick your character in the Color option.','Battery details are not listed on the product page.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Game questions',cta_scheme:'accent-1',cta_heading:'Find a character to play with',cta_text:'Choose your character and add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your character'},[
   ['How is it powered?','It is battery-powered for use anywhere.'],
   ['What ages is it for?','The manufacturer lists ages 7 to 14.'],
   ['What does the game do?','It is an electronic whack-a-mole style game where you press buttons to pass levels.'],
   ['What is it made of?','Plastic and ABS.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
