const L=require('../tools/mk');
L.build({handle:'silicone-pet-licking',
 badge:'3 mat styles · 6 colors · dogs and cats',
 benefits:[['bowl','Slow-feeder, hidden-food, lick styles'],['shield','Food-grade, dishwasher-safe silicone'],['pin','Suction cups grip floors and tiles'],['paw','For dogs and cats']],
 sections:[
  L.hero({layout:'split',color_scheme:'inverse',eyebrow:'Pet licking mat',heading:'Make mealtime a puzzle for your dog or cat',text:'This silicone mat has a textured surface that encourages natural licking. Choose a slow-feeder pattern, a hidden-food mat or an all-in-one water and lick pad, in six colors.',cta_label:'Choose your mat',note:'Specifications are provided by the manufacturer. Check with your vet if you have questions about your pet\'s feeding.',product_image_index:1,image_alt:'Three interlocking silicone puzzle-piece mats in blue, orange and pink on a marble surface'},[['3','mat styles'],['6','colors'],['-40 to 250 C','listed temperature range']]),
  L.feat({style:'rows',columns:'3',color_scheme:'background-1',eyebrow:'Three ways to serve',heading:'Pick the pattern that suits your pet'},[
   ['bowl','Slow feeder puzzle mat','A textured puzzle pattern turns food into something to work at.'],
   ['puzzle','Hidden food mat','Hide treats or food in the surface to keep your pet busy.'],
   ['droplet','All-in-one lick pad','A water and licking station in a single pad.']]),
  L.it({image_position:'left',media_style:'framed',color_scheme:'accent-2',eyebrow:'In the home',heading:'Easy to clean and easy to keep in place',text:'Suction cups on the bottom grip floors and tiles so the mat stays put while your pet eats or licks. The silicone is food grade, odorless and described as dust-resistant and easy to wash by hand or in the dishwasher.',cta_label:'Choose your mat',product_image_index:2,image_alt:'Corgi standing beside green interlocking silicone feeding mats on a wood floor'},['Suction cups on the underside','Dishwasher and hand-wash friendly','Microwave, oven and freezer safe according to the listing']),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Mat details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Food-grade silicone'],['Colors','Green, macaron blue, macaron pink, pomegranate red, Klein blue, lemon yellow'],['Hidden food mat','27 x 21 x 5 cm, 540 g'],['Slow feeder mat','27 x 21 x 2.9 cm, 393 g'],['All-in-one water / lick pad','27 x 21 x 3.7 cm, 340 g'],['Temperature range','-40 to 250 C'],['In the box','1 pet licking mat']],
   ['Pick your style and color in the Specifications option.','Check with your vet if you have questions about your pet\'s diet or feeding routine.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Pet mat questions',cta_scheme:'accent-1',cta_heading:'Add a licking mat to your pet routine',cta_text:'Choose a style and color, then add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your mat'},[
   ['What is it made of?','Food-grade silicone.'],
   ['Will it slide around?','Suction cups on the bottom hold it to floors and tiles.'],
   ['How do I clean it?','By hand or in the dishwasher.'],
   ['Is it for dogs or cats?','Both. It is described for dogs and cats.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
