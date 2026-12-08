const L=require('../tools/mk');
L.build({handle:'thickened-pvc',
 badge:'60 cm and 100 cm · water or air',
 benefits:[['droplet','Fill with water or air'],['sun','Cool surface for summer play'],['move','60 cm and 100 cm sizes'],['shield','Thickened, non-toxic PVC']],
 sections:[
  L.it({image_position:'left',media_style:'framed',color_scheme:'inverse',eyebrow:'100 cm round mat',heading:'An underwater scene to pat, kick and crawl across',text:'The mat shows sharks, dolphins, octopuses and other sea creatures through a clear water layer. Fill it with water or air and let little hands and feet make the creatures move.',cta_label:'Choose your mat',product_image_index:8,image_alt:'Round blue inflatable water mat with a shark, dolphin, crab and octopus design'},['Round and square shapes','Sharks, dolphins, octopuses and tropical fish','Optional pump set']),
  L.feat({style:'cards',columns:'3',color_scheme:'background-1',eyebrow:'Sensory play',heading:'Designed for floor time and garden days'},[
   ['sparkles','Bright underwater themes','Vibrant sea-life prints are described as supporting visual perception and color recognition.'],
   ['hand','Pat, kick and crawl','Encourages crawling, kicking and patting to build gross motor skills.'],
   ['sun','Cooling summer fun','Filled with water or air, it offers a cool surface for outdoor summer play.']]),
  L.hero({layout:'split',color_scheme:'scheme-64a2b88c-c634-4339-8359-e0e748086a7e',eyebrow:'Sizes and styles',heading:'Choose a 60 cm or 100 cm mat in your favorite sea theme',text:'Small mats are about 60 x 60 cm and larger mats are about 100 cm across or square. Select a shark, dolphin, octopus, tropical fish or underwater world design.',cta_label:'Choose your mat',note:'Specifications are provided by the manufacturer. Please supervise babies during water play.',product_image_index:0,image_alt:'Round inflatable water mat printed with a colorful underwater reef scene and fish'},[['60 cm','small mat'],['100 cm','large mat']]),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Mat details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Type','Inflatable water / pat mat'],['Material','PVC, thickened'],['Small mats','About 60 x 60 cm'],['Medium and large mats','About 100 cm diameter or side length'],['Options','Pat pad, or pat pad with pump'],['In the box','1 inflatable water mat']],
   ['The smooth PVC surface wipes clean after use.','Use indoors or outdoors, and always supervise babies during water play.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Water mat questions',cta_scheme:'accent-1',cta_heading:'Make floor time a little more fun',cta_text:'Choose a size and theme, then add the water mat to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your mat'},[
   ['What do I fill it with?','Water or air.'],
   ['How do I clean it?','Wipe the smooth PVC surface after use.'],
   ['What sizes are there?','About 60 cm and about 100 cm, in round and square styles.'],
   ['Is a pump included?','Only in the option labeled with a pump.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
