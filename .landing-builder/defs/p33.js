const L=require('../tools/mk');
L.build({handle:'kids-uv400',
 badge:'8 frame and lens styles · ages 3 to 10',
 benefits:[['sun','UV400 lens protection rating'],['wind','Windproof and dustproof design'],['feather','Lightweight polycarbonate frame and lens'],['smile','Half-frame fit for ages 3 to 10']],
 sections:[
  L.hero({layout:'split',color_scheme:'background-2',eyebrow:'Kids sports sunglasses',heading:'Wraparound shades for bikes, skates and scooters',text:'These sporty half-frame glasses have a one-piece lens with a mirrored finish and a frame designed for children aged 3 to 10. Choose from eight color combinations.',cta_label:'Choose your style',note:'Specifications are provided by the manufacturer.',product_image_index:1,image_alt:'Pink sports sunglasses with a mirrored rainbow lens resting on a white block against a pink background'},[['UV400','lens rating'],['3-10','recommended age'],['8','color styles']]),
  L.feat({style:'rows',columns:'2',color_scheme:'background-1',eyebrow:'Built for active kids',heading:'Light, sporty and made to stay on'},[
   ['sun','UV400 rating','The listing gives UV400 protection and a Category 3 sunshade transmittance.'],
   ['feather','Polycarbonate parts','PC lenses and frames described as durable, lightweight and shatter-resistant.'],
   ['wind','Windproof and dustproof','Designed to shield eyes from wind and debris while cycling or skating.'],
   ['hand','Secure half-frame fit','An ergonomic half-frame structure aims to prevent slipping during movement.']]),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Glasses details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Frame and lens options'},[
   ['Recommended age','3-10 years'],['Lens material','Polycarbonate (PC)'],['Frame material','PC'],['UV protection','UV400'],['Polarized','No'],['Structure','Half frame'],['Style','Polygon / sporty'],['Transmittance','Category 3 (sunshade)'],['In the box','1 pair of sunglasses']],
   ['Black frame, gray lens','Green frame, color film','Blue frame, color film','Black frame, color film','Red frame, color film','Pink frame, color film','Black frame, silver lens','White frame, color film']),
  L.it({image_position:'left',media_style:'framed',color_scheme:'accent-2',eyebrow:'Red and orange',heading:'Speckled frames and mirrored lenses',text:'The frames carry a speckled pattern with cut-out arms, and the mirrored lenses reflect a spread of warm colors. The red frame with its orange mirror is one of the eight options.',cta_label:'Choose your style',product_image_index:9,image_alt:'Sports sunglasses with a red speckled frame and orange to green mirrored lens on a white background'},['Eight frame and lens combinations','Polarization is not included','Windproof design']),
  L.faq({faq_scheme:'inverse',faq_heading:'Sunglasses questions',cta_scheme:'scheme-black',cta_heading:'Pick a pair for the next ride',cta_text:'Choose a frame and lens combination and add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your style'},[
   ['What age are they for?','The manufacturer lists children aged 3 to 10.'],
   ['Are they polarized?','No. The lenses are not polarized.'],
   ['What are they made of?','Polycarbonate (PC) lenses and frames.'],
   ['What UV rating do they have?','UV400, with a Category 3 sunshade transmittance.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
