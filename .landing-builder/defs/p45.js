const L=require('../tools/mk');
L.build({handle:'wooden-animal-five-note',
 badge:'Rabbit, little bear or owl · 5 notes',
 benefits:[['bell','Five-note wooden xylophone'],['paw','Rabbit, little bear or owl design'],['hand','Smooth natural wood with 2 mallets'],['shield','Listed as CE and CPC compliant']],
 sections:[
  L.feat({style:'rows',columns:'2',color_scheme:'background-1',eyebrow:'First instrument',heading:'Five notes, one animal friend'},[
   ['bell','Basic musical ideas','The five-note bar structure introduces simple rhythm and music early.'],
   ['hand','Hand-eye coordination','Striking each bar builds coordination and auditory perception.'],
   ['paw','Animal shapes','A rabbit, little bear or owl catches attention and invites play.'],
   ['leaf','Natural wood','Crafted from natural wood with smooth edges.']]),
  L.hero({layout:'reverse',color_scheme:'accent-2',eyebrow:'Wooden xylophone toy',heading:'Tap the colored bars to hear a tune take shape',text:'Each bar sits on a wooden animal body, from muted cream and gold to warm brown. Pick the bear, rabbit or owl and play it with the included mallets.',cta_label:'Choose your animal',note:'Specifications are provided by the manufacturer.',product_image_index:4,image_alt:'Wooden bear-shaped xylophone with five metal bars from cream to brown and a leaf-shaped mallet'},[['5','notes'],['2','mallets'],['4-6','recommended age']]),
  L.it({image_position:'left',media_style:'framed',color_scheme:'inverse',eyebrow:'Small hands, easy play',heading:'A mallet made for little grips',text:'The product photo shows a leaf-shaped wooden mallet beside the bear. Weights shown in the photos run from about 124 g for the rabbit to about 131 g for the bear and owl.',cta_label:'Choose your animal',product_image_index:1,image_alt:'Wooden animal xylophone beside a leaf-shaped hammer and close-ups of its five tone bars'},['Rabbit, little bear and owl styles','Wooden striking mallets','Bubble bag packaging']),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Xylophone details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Wood'],['Type','Percussion instrument toy, xylophone'],['Notes','5'],['Styles','Rabbit, little bear, owl'],['Recommended age','4-6 years'],['Packaging','Bubble bag'],['In the box','1 xylophone toy, 2 mallets']],
   ['The manufacturer lists the toy as complying with CE and CPC standards.','Pick your animal in the Color option.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Music questions',cta_scheme:'scheme-black',cta_heading:'Start with five notes',cta_text:'Pick an animal and add the xylophone to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your animal'},[
   ['How many notes does it have?','Five.'],
   ['Are mallets included?','Yes. The packing list includes 2 mallets.'],
   ['What age is it for?','The manufacturer lists children aged 4 to 6.'],
   ['What is it made of?','Natural wood with smooth edges.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
