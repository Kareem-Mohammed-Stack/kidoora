const L=require('../tools/mk');
L.build({handle:'kids-sand-digging',
 badge:'3 to 9-piece sets · green, yellow or pink',
 benefits:[['bowl','Bucket sets from 3 to 9 pieces'],['umbrella','For sandpits, beaches and water play'],['shield','Non-toxic plastic and soft rubber'],['hand','Shovels, rakes and sand molds']],
 sections:[
  L.feat({style:'solid',columns:'3',color_scheme:'background-1',eyebrow:'Sand and water play',heading:'Dig, build and pour wherever the sand is'},[
   ['umbrella','Indoors or out','Suitable for indoor sand pits as well as outdoor beach or water play.'],
   ['hand','Skill building','Digging and building help develop hand-eye coordination, creativity and social skills.'],
   ['shield','Sturdy and safe','Non-toxic plastic and soft rubber made to withstand frequent use in sand and water.']]),
  L.it({image_position:'left',media_style:'framed',color_scheme:'accent-2',eyebrow:'Macaron colors',heading:'A bright yellow bucket, an orange trowel and a blue rake',text:'The sets come in green, yellow and pink, with matching buckets and shovels in cheerful pastel colors. The 5- and 9-piece sets also add a kettle for watering the sand.',cta_label:'Choose your set',product_image_index:3,image_alt:'Yellow sand bucket, orange trowel, green rake and blue scoop on a beach with dune grass behind'},['4-piece and 8-piece bucket sets','5-piece and 9-piece sets with a kettle','Dump truck sets with 4, 8 or 9 pieces']),
  L.hero({layout:'split',color_scheme:'background-1',eyebrow:'Beach toy sets',heading:'A bucket, shovel and molds for every sandcastle',text:'Pick the set size that suits your sandbox, from a 3-piece shovel set up to 9-piece bucket sets. Every set is made for digging, building and splashing.',cta_label:'Choose your set',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Green, yellow and pink beach buckets with blue shovels, rakes and sand molds on a sunny sand surface'},[['3-9','pieces per set'],['3','bucket colors']]),
  L.specs({layout:'reverse',color_scheme:'inverse',specs_heading:'Set details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Set options'},[
   ['Material','Plastic and soft rubber'],['Function','Sand digging and water play'],['Recommended age','4-6 years and 7-14 years'],['Colors','Green, yellow, pink'],['In the box','1 sand toy set']],
   ['3-piece beach shovel set','4-piece bucket set (green, yellow, pink)','5-piece bucket and kettle set','8-piece bucket set','9-piece bucket and kettle set','Dump truck plus a 4, 8 or 9-piece set']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'background-1',faq_heading:'Sand toy questions',cta_scheme:'accent-1',cta_heading:'Head for the sandbox',cta_text:'Pick a set size and color, then add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your set'},[
   ['What is it made of?','Plastic and soft rubber, which the manufacturer describes as non-toxic.'],
   ['Where can it be used?','In indoor sand pits and outdoors at the beach or for water play.'],
   ['What set sizes are there?','3, 4, 5, 8 and 9 pieces, plus dump truck sets.'],
   ['What age is it for?','The listing mentions children aged 4 to 6 and 7 to 14.']],L.POL),
  L.related()]});
