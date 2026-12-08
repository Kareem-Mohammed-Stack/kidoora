const L=require('../tools/mk');
const POL=['Shipping and returns','Delivery details are in our {shipping_policy}, and return conditions are in our {refund_policy}.'];
L.build({handle:'childrens-kinetic',
 badge:'Sandbox tray, molds and 4 construction vehicles',
 benefits:[['box','Tray doubles as storage'],['layers','73 or 99 pieces, 2 or 4 lb of sand'],['hand','Sand that does not stick to hands'],['smile','For ages 4 to 14']],
 sections:[
  L.it({image_position:'right',media_style:'framed',color_scheme:'accent-2',eyebrow:'Indoor sand play',heading:'A construction site on your tabletop',text:'A dual-use sandbox tray holds the sand while children sculpt, dig and build with molds, tools and four construction vehicles. When playtime ends, the tray stores the kit.',cta_label:'Choose your kit',product_image_index:3,image_alt:'Child playing with orange sandbox tray, sand castles and toy construction vehicles'},['Dual-use storage sandbox tray','Molds and tools: 67 pieces in the 73-piece set, 93 in the 99-piece set','4 construction toy vehicles']),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Kit contents and details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Silica sand (kinetic sand)'],['Sand weight','2 lb in the 73-piece set, 4 lb in the 99-piece set'],['Molds and tools','67 pieces in the 73-piece set, 93 in the 99-piece set'],['Vehicles','4 construction toy vehicles'],['Sand colors','Natural beige, pink, blue'],['Age range','4-6 years, 7-14 years'],['Packaging','White box'],['In the box','1 sand kit, 1 sandbox tray, 1 set of molds and tools, 4 vehicles, 1 instruction manual']],
   ['Pick the sand color and set size in the Specifications option.','A Space Sand refill is also offered in the options.']),
  L.feat({style:'solid',columns:'3',color_scheme:'inverse',eyebrow:'Why it works',heading:'Sand that holds a shape and flows like liquid'},[
   ['hand','Tidy to handle','Described as not sticking to hands or clothes, which helps keep the play area clean.'],
   ['layers','Shapes hold, then pour','The sand keeps its shape when compressed and flows when poured.'],
   ['puzzle','Skill-building play','Sculpting and building support fine motor skills, creativity and visual perception.']]),
  L.ugc({color_scheme:'background-1'}),
  L.hero({layout:'centered',color_scheme:'background-1',eyebrow:'Sets and refills',heading:'Choose the set size that suits your play space',text:'The 73-piece set comes with 2 lb of sand and the 99-piece set with 4 lb. Both come in natural, pink or blue sand, and a Space Sand refill is available too.',cta_label:'Choose your kit',product_image_index:5,image_alt:'Original color sand family edition showing the tray, molds, flags and construction vehicles in the 99-piece set'},[]),
  L.faq({faq_scheme:'inverse',faq_heading:'Sand play questions',cta_scheme:'accent-1',cta_heading:'Start building in the sandbox',cta_text:'Pick the sand color and set size, then add the kit to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your kit'},[
   ['What is the sand made of?','The manufacturer lists silica sand and describes it as safe and non-toxic for indoor play.'],
   ['What is the difference between the 73-piece and 99-piece sets?','The 73-piece set has 2 lb of sand and 67 molds and tools. The 99-piece set has 4 lb of sand and 93 molds and tools.'],
   ['Does it include a tray?','Yes. A dual-use storage sandbox tray is part of the kit.'],
   ['What ages is it for?','The listed age ranges are 4 to 6 years and 7 to 14 years.']],POL),
  L.related()]});
