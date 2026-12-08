const L=require('../tools/mk');
L.build({handle:'christmas-countdown',
 badge:'24 compartments · mystery squishy toys',
 benefits:[['gift','24 daily surprises to open'],['bell','A countdown to Christmas'],['sparkles','Squishy dumpling fidget toys'],['hand','Soft TPR for tactile fidgeting']],
 sections:[
  L.hero({layout:'reverse',color_scheme:'accent-1',eyebrow:'Mystery dumpling advent calendar',heading:'Twenty-four little surprises to open before Christmas',text:'Each of the 24 compartments hides a squishy toy or blind box surprise, so every day of the countdown brings something new to squeeze and collect.',cta_label:'Get the calendar',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Mystery Dumpling advent calendar box with Christmas decorations and squishy dumpling characters in front'},[['24','compartments'],['15-35','listed age range']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'background-1',eyebrow:'What is inside',heading:'Squishy dumplings with holiday hats and horns',text:'The compartments hold unique squishy toys in a soft TPR material. The photo shows the kind of characters you can find, from reindeer to Santa hat dumplings. Your exact toys are a surprise.',cta_label:'Get the calendar',product_image_index:2,image_alt:'Grid of colorful squishy dumpling toys, some with reindeer antlers and Santa hats'},['24 compartments open one at a time','Unique squishy toy or blind box in each','Color box packaging']),
  L.specs({layout:'split',color_scheme:'accent-2',specs_heading:'Calendar details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','TPR (thermoplastic rubber)'],['Compartments','24'],['Age recommendation','15-35 years (teenagers and adults)'],['Skills','Visual, emotional, manual dexterity, sensory perception'],['Style','24-hole Christmas blind box, style A'],['Packaging','Color box'],['In the box','1 Christmas advent calendar blind box']],
   ['Each toy is a surprise, so contents are not shown in advance.','This calendar is sold as one style: the 24-hole Christmas blind box A.']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'inverse',faq_heading:'Calendar questions',cta_scheme:'scheme-black',cta_heading:'Start your own countdown',cta_text:'Add the advent calendar to your cart.',show_price:true,cta_label:'Get the calendar'},[
   ['How many surprises are inside?','There are 24 compartments, and each holds a squishy toy or blind box surprise.'],
   ['What is it made of?','The toys are made of TPR (thermoplastic rubber).'],
   ['Who is it for?','The manufacturer recommends it for ages 15 to 35, teenagers and adults.'],
   ['Is it a good gift?','It is listed as suitable for gifting, including at Christmas.']],L.POL),
  L.related()]});
