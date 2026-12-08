const L=require('../tools/mk');
L.build({handle:'colorful-pearl',
 badge:'Pearl egg crystal slime',
 benefits:[['sparkles','Pearls and colorful flakes inside'],['hand','Soft, malleable sensory texture'],['heart','Fun to share and play together'],['puzzle','Works on grasping and coordination']],
 sections:[
  L.it({image_position:'right',media_style:'framed',color_scheme:'accent-2',eyebrow:'Pearl egg slime',heading:'Crack open an egg of glittering crystal slime',text:'The slime comes inside a clear egg-shaped shell, packed with embedded pearls and colorful flakes. Open it and the soft, malleable slime spills out, ready to press, pull and mold.',cta_label:'Get the pearl egg',product_image_index:1,image_alt:'Open clear egg shell with pink crystal slime and pearls spilling onto a wooden surface beside blue and pink eggs'},['Egg-shaped clear shell','Embedded pearls and colorful flakes','1 pearl crystal mud egg per order']),
  L.feat({style:'solid',columns:'2',color_scheme:'background-1',eyebrow:'Why it is fun',heading:'A small egg for hands-on play'},[
   ['hand','Sensory play','Tactile interaction supports hand-eye coordination and sensory development.'],
   ['smile','Soft and malleable','The squishy texture is made for stress relief and focus.'],
   ['heart','Together time','Supports parent-child bonding and group activities.'],
   ['puzzle','Skill training','Listed for visual, hands-on, sensory and grasping practice.']]),
  L.specs({layout:'reverse',color_scheme:'background-1',specs_heading:'Egg details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Resin'],['Product type','Crystal mud / pearl mud'],['Ability training','Visual, hands-on, sensory, grasping, hand-eye coordination'],['In the box','1 pearl crystal mud egg']],
   ['This page is for a single egg in mixed colors.','Product photos show several colors of egg, so the color you receive is mixed.']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'inverse',faq_heading:'Pearl egg questions',cta_scheme:'accent-1',cta_heading:'Add a pearl egg',cta_text:'Add the slime egg to your cart.',show_price:true,cta_label:'Get the pearl egg'},[
   ['What is inside the egg?','Crystal slime with embedded pearls and colorful flakes.'],
   ['How many are included?','One pearl crystal mud egg.'],
   ['Can I pick a color?','This listing is sold as a single mixed-color style.']],L.POL),
  L.related()]});
