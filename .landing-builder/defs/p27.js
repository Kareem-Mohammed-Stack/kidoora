const L=require('../tools/mk');
L.build({handle:'foaming-slime',
 badge:'38 themed options · 110 ml per box',
 benefits:[['sparkles','38 themed options to choose from'],['droplet','Soft foaming slime texture'],['box','110 ml per container'],['heart','Fun for parent-child play']],
 sections:[
  L.it({image_position:'left',media_style:'tall',color_scheme:'accent-2',eyebrow:'Strawberry cream',heading:'Foamy slime that holds its swirls and dimples',text:'This clay-based slime has a unique foaming texture, so it piles up into soft peaks and sinks into smooth dimples when you press it. Each container holds 110 ml.',cta_label:'Choose your slime',product_image_index:3,image_alt:'Pink and white swirled foaming slime with a small strawberry decoration and a finger-sized dimple'},['Clay-based slime','110 ml per container','Containers measure 7 cm by 4 cm']),
  L.hero({layout:'centered',color_scheme:'background-1',eyebrow:'Sensory slime',heading:'Pick a flavor and a mood: peach honey, sea of stars, unicorn and more',text:'The selector lists 38 options, with themes from strawberries and peaches to avocado, winter ice and unicorn blends. Each one is a small container of foaming slime for sensory play.',cta_label:'Choose your slime',note:'Specifications are provided by the manufacturer.',product_image_index:2,image_alt:'Round slime containers with white and colored lids arranged in a loose group on a white background'},[['38','selector options'],['110 ml','per container']]),
  L.feat({style:'solid',columns:'3',color_scheme:'inverse',eyebrow:'Hands-on play',heading:'Soft, squishy and made to share'},[
   ['hand','Sensory play','Foaming texture supports hand-eye coordination and sensory development.'],
   ['heart','Parent-child bonding','Described as ideal for playing together and for stress-relief activities.'],
   ['puzzle','Cognitive skills','Shaping and pressing the foam builds cognitive skills as well as dexterity.']]),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Slime details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Clay-based slime'],['Volume','110 ml per container'],['Container size','7 x 4 cm'],['In the box','1 foaming glue slime']],
   ['Choose your theme in the Specifications option.','Product photos show example textures and colors for each theme.']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'background-1',faq_heading:'Slime questions',cta_scheme:'scheme-black',cta_heading:'Find your foaming slime',cta_text:'Choose a theme and add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your slime'},[
   ['How much slime is in each container?','110 ml.'],
   ['What is it made of?','A clay-based slime.'],
   ['How many themes are there?','The selector shows 38 options.'],
   ['What does it feel like?','A soft, foamy texture for pressing, stretching and shaping.']],L.POL),
  L.related()]});
