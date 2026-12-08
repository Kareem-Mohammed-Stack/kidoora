const L=require('../tools/mk');
const POL=['Shipping and returns','Delivery details are in our {shipping_policy}, and return conditions are in our {refund_policy}.'];
L.build({handle:'children-baby-waterproof',
 badge:'Adjustable fit · newborn to toddler',
 benefits:[['droplet','Helps keep shampoo out of eyes and ears'],['ruler','Adjustable for newborn to toddler heads'],['feather','Soft PE material, 69 g per cap'],['wash','Smooth surface rinses and dries fast']],
 sections:[
  L.hero({layout:'reverse',color_scheme:'scheme-64a2b88c-c634-4339-8359-e0e748086a7e',eyebrow:'Baby bath hat',heading:'Hair wash time, with the water kept off the face',text:'This adjustable shampoo cap is made to block shampoo and water from the eyes, ears and face while you rinse. Pick a crocodile, dino, crown, bear, owl or elf design.',cta_label:'Choose a design',note:'Specifications are provided by the manufacturer.',product_image_index:3,image_alt:'Yellow and blue crocodile-style baby shampoo cap with an open ring for the head'},[['69 g','per cap'],['18','style and color options']]),
  L.it({image_position:'left',media_style:'framed',color_scheme:'background-1',eyebrow:'Fit and flow',heading:'A three-dimensional shape that guides water away',text:'The product image describes a three-dimensional fit that stops dripping while you wash hair. The adjustable design is made to suit newborns, infants and toddlers without feeling too tight or too loose.',cta_label:'Choose a design',product_image_index:2,image_alt:'Green and cream shampoo caps with water streaming off the brim'},['Adjustable for different head sizes','Waterproof design for hair washing','Fun cartoon styles']),
  L.feat({style:'cards',columns:'2',color_scheme:'accent-2',eyebrow:'Details',heading:'Made to be gentle and quick to clean'},[
   ['droplet','Waterproof protection','Designed to block shampoo and water from the eyes, ears and face.'],
   ['feather','Soft PE material','Described as soft, skin-friendly and non-toxic for delicate baby skin.'],
   ['sparkles','Cartoon designs','Crocodile, dinosaur, crown, bear, owl and elf styles make bath time more playful.'],
   ['wash','Easy cleaning','The smooth surface rinses and dries quickly after use.']]),
  L.specs({layout:'reverse',color_scheme:'background-1',specs_heading:'Size and material',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','PE (polyethylene)'],['Net weight','0.069 kg per piece'],['Crocodile style','22 x 24.5 x 6 cm'],['Crown style','24 x 23 x 4 cm'],['Other styles','Approx. 22-24 cm diameter'],['In the box','1 shower cap']],
   ['Style and color are chosen in the Color option.','Sizes vary slightly by style, so compare the dimensions listed here.']),
  L.faq({faq_scheme:'background-1',faq_heading:'Bath time questions',cta_scheme:'accent-1',cta_heading:'Choose your bath-time character',cta_text:'Pick a style and color, then add the shampoo cap to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose a design'},[
   ['Who is it for?','It is designed with an adjustable fit for newborns, infants and toddlers.'],
   ['What is it made of?','PE (polyethylene), described by the manufacturer as soft, skin-friendly and non-toxic.'],
   ['How much does it weigh?','0.069 kg per piece.'],
   ['How do I clean it?','The smooth surface is meant for quick rinsing and drying after use.']],POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
