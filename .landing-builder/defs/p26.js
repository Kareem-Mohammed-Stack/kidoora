const L=require('../tools/mk');
L.build({handle:'electric-suspension-football',
 badge:'Suspended football · lights and music on select models',
 benefits:[['ball','Suspended football with LED lights'],['volume','Light and music on select models'],['smile','Single-player or two-player battle'],['battery','Needs 3 AA batteries (not included)']],
 sections:[
  L.hero({layout:'reverse',color_scheme:'background-2',eyebrow:'Indoor football toy',heading:'Kick a floating football around the living room',text:'This suspended football glides over the floor with glowing LED lights, so children can practice shots indoors without a big outdoor space. Choose a light-only or a light-and-music model.',cta_label:'Choose your model',note:'Specifications are provided by the manufacturer.',product_image_index:3,image_alt:'Boy kicking a glowing foam-edged football while two more light-up footballs sit on the floor'},[['3 AA','batteries, not included'],['4+','recommended age']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'accent-2',eyebrow:'Play with others',heading:'Practice alone or battle a friend',text:'The game supports single-player practice and two-player battle modes, which makes it easy to share with family or friends. Product photos show children playing with several lit footballs at once.',cta_label:'Choose your model',product_image_index:2,image_alt:'Children kicking glowing light-up footballs on a grass lawn'},['Single-player practice','Two-player battle mode','Easy assembly for quick setup and storage']),
  L.feat({style:'solid',columns:'4',color_scheme:'background-1',eyebrow:'Details',heading:'Built for lots of kicks'},[
   ['light','LED lights','Integrated LEDs add excitement to the game.'],
   ['volume','Music effects','Selected models add music to the lights.'],
   ['shield','Sturdy plastic','Made from plastic described as strong enough for frequent kicking.'],
   ['home','Indoor fun','A football activity that does not need a large outdoor space.']]),
  L.specs({layout:'reverse',color_scheme:'background-1',specs_heading:'Football details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Models'},[
   ['Material','Plastic'],['Power','3 x AA batteries (not included)'],['Packaging','Color box or bag, depending on model'],['Recommended age','4 years and above'],['In the box','1 football toy, 1 instruction manual']],
   ['809-2A: box, blue and white','809A: bag, blue and white','809-2: box, black and white','809: bag, black and white','5720: box, light and music','5720A: box, light only','5678: bag, light and music','Bag, light only']),
  L.faq({faq_scheme:'inverse',faq_heading:'Football questions',cta_scheme:'scheme-black',cta_heading:'Start a game indoors',cta_text:'Choose a model and add it to your cart. Batteries are not included.',show_price:true,price_prefix:'From',cta_label:'Choose your model'},[
   ['Are batteries included?','No. It needs 3 AA batteries, which are not included.'],
   ['Does every model play music?','No. Some models have lights and music, and others have lights only. Check the model name in the selector.'],
   ['How many players?','It supports single-player practice and two-player battle modes.'],
   ['What age is it for?','The manufacturer lists children aged 4 and above.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
