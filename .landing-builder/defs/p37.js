const L=require('../tools/mk');
L.build({handle:'magic-water',
 badge:'Water-only drawing · reusable',
 benefits:[['droplet','Draws with water only, no ink'],['refresh','Drawings fade as they dry, reuse again'],['ruler','Large 100 x 70 cm drawing area'],['smile','Listed for ages 4 to 6']],
 sections:[
  L.hero({layout:'split',color_scheme:'accent-2',eyebrow:'Water drawing mat',heading:'Paint with water on a mat that clears itself',text:'Fill a water brush and draw on the polyester mat. Colors appear while it is wet and fade as it dries, so the same mat can be used again and again without paint or markers.',cta_label:'Get the mat',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Three children drawing on a large ocean-themed water drawing mat with shapes, stencils and water pens beside it'},[['100 x 70 cm','mat area'],['4-6','listed age']]),
  L.steps({layout:'columns',color_scheme:'background-1',eyebrow:'How to use the water brush',heading:'Fill, close and start painting'},[
   ['Loosen the cap','Turn the cap toward ON to loosen it.'],
   ['Fill with water','Fill the brush with clean water.'],
   ['Tighten the cap','Turn the cap toward OFF to tighten it.'],
   ['Start painting','Draw on the mat and watch the colors appear.']]),
  L.feat({style:'solid',columns:'3',color_scheme:'inverse',eyebrow:'Why parents like it',heading:'Mess-free and made to be reused'},[
   ['droplet','No paints or markers','Only water is needed, which keeps clothes and floors clean.'],
   ['refresh','Reusable polyester','Drawings appear when wet and fade away when dry for endless reuse.'],
   ['hand','Skills while playing','Supports fine motor skills, color recognition and creativity.']]),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Mat details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Polyester'],['Type','Watercolor drawing board / floor mat'],['Mat size','100 x 70 cm (product photo)'],['Function','Writing, painting, early education, color recognition'],['Recommended age','4-6 years'],['Packaging','Color box'],['Packing list','1 water drawing mat']],
   ['Product photos show water pens, stencils and shapes next to the mat, while the packing list names the mat only. Please rely on the packing list.','Drawings clear as the water dries, which depends on temperature and air flow.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Drawing mat questions',cta_scheme:'scheme-black',cta_heading:'Let them paint with water',cta_text:'Add the drawing mat to your cart.',show_price:true,cta_label:'Get the mat'},[
   ['Do I need paint?','No. The mat uses water only.'],
   ['Do the drawings disappear?','Yes. They fade as the mat dries, so you can draw again.'],
   ['Are pens included?','The title mentions a pen and the photos show pens, but the packing list lists only the mat. Please check before buying if you need them.'],
   ['What age is it for?','The listing gives children aged 4 to 6.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
