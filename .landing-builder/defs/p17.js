const L=require('../tools/mk');
L.build({handle:'cute-capybara',
 badge:'12 styles · about 18 cm',
 benefits:[['heart','12 styles: capybara, husky, panda'],['hand','Wraps around your wrist'],['feather','Polyester plush with PP cotton filling'],['ruler','About 18 cm tall']],
 sections:[
  L.hero({layout:'centered',color_scheme:'background-1',eyebrow:'Plush wrist companion',heading:'A soft capybara that goes wherever your wrist goes',text:'This plush doubles as a bracelet: wrap it around your wrist or sit it on your desk. Pick a capybara in brown, pink or beige, or choose a husky or panda, with or without a turtle shell.',cta_label:'Choose your plush',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Collage of capybara, pink and beige plush bracelets wrapped around a wrist, with a green turtle shell on some'},[['12','styles'],['~18 cm','height']]),
  L.it({image_position:'left',media_style:'tall',color_scheme:'inverse',eyebrow:'Black and white',heading:'The panda that hugs your wrist',text:'The product photos show each plush curled around a wrist. There are capybara versions with a turtle shell, a baseball accessory or no accessory, as well as husky, bear and panda designs.',cta_label:'Choose your plush',product_image_index:7,image_alt:'Panda plush bracelet wrapped around a wrist in a warm room'},['Capybara, husky, bear and panda designs','Optional turtle shell and baseball accessories','Versions with a movable tail']),
  L.feat({style:'solid',columns:'3',color_scheme:'accent-2',eyebrow:'Why it is easy to like',heading:'Soft, portable and a little bit playful'},[
   ['feather','Soft to the touch','High-quality polyester fiber with PP cotton filling for a soft feel.'],
   ['hand','Movable tail','Some versions have a tail that shakes or rotates for extra fun.'],
   ['move','Easy to carry','About 18 cm tall, so it fits in a bag or pocket as well as on your wrist.']]),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Plush details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Outer fabric','Polyester fiber'],['Filling','PP cotton'],['Height','Approximately 18 cm'],['Designs','Capybara (basic, turtle style, bare, pink and beige variants), husky, bear, panda, rotating tail version'],['In the box','1 plush toy bracelet']],
   ['Pick your style in the Color option.','Accessories such as the turtle shell and baseball vary by style.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Plush questions',cta_scheme:'accent-1',cta_heading:'Pick your plush pal',cta_text:'Choose a style and add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your plush'},[
   ['How tall is it?','About 18 cm.'],
   ['What is it made from?','Polyester fiber outer fabric with PP cotton filling.'],
   ['Can I wear it?','Yes. It is designed as both a plush toy and a wrist bracelet accessory.'],
   ['Does the tail move?','Some versions have a movable tail that can shake or rotate.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
