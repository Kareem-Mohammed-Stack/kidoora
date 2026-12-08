const L=require('../tools/mk');
L.build({handle:'wooden-parent-child',
 badge:'2 wooden puzzle games · parent-child play',
 benefits:[['puzzle','2 wooden puzzle games to choose from'],['heart','Parent-child Quick Battle play'],['leaf','Natural wood with smooth edges'],['smile','Listed for ages 4 to 6']],
 sections:[
  L.it({image_position:'left',media_style:'framed',color_scheme:'accent-2',eyebrow:'Block puzzle',heading:'Fit the colorful blocks to the picture card',text:'Hundreds of small wooden pieces in bright colors have to be arranged to match the pattern on each card. The product photos show the pieces spread out beside cards that give the target shape.',cta_label:'Choose your game',product_image_index:1,image_alt:'Colorful wooden block pieces arranged around pattern cards on a white background'},['Wooden pieces and pattern cards','Instruction manual included','Color box packaging']),
  L.feat({style:'cards',columns:'3',color_scheme:'background-1',eyebrow:'Think and play',heading:'A puzzle for two'},[
   ['puzzle','Logic and focus','Builds logical thinking, concentration and problem-solving skills.'],
   ['heart','Play together','Encourages cooperative play between parents and children.'],
   ['target','Quick Battle modes','Competitive rounds make learning fun and keep children engaged.']]),
  L.hero({layout:'split',color_scheme:'inverse',eyebrow:'Two styles',heading:'Choose the square puzzle or the quick-solve battle',text:'The CS block puzzle focuses on fitting shapes, while the GB quick-fight game turns the same idea into a head-to-head race. Both are made of natural wood.',cta_label:'Choose your game',note:'Specifications are provided by the manufacturer.',product_image_index:3,image_alt:'Boxed wooden block puzzle game with colorful pieces and pattern cards laid out on a wooden table'},[['2','game styles'],['4-6','recommended age']]),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Game details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Wood'],['Weight','0.25 to 0.3 kg, depending on the model'],['Package size','15 x 17 x 3.5 cm or 17 x 15 x 3.5 cm'],['Recommended age','4-6 years'],['Packaging','Color box'],['In the box','1 wooden puzzle set, 1 instruction manual']],
   ['Choose CS Block Puzzle or GB Quick Fight in the Color option.','Wood is described as natural, with smooth edges and a non-toxic finish.']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'inverse',faq_heading:'Puzzle questions',cta_scheme:'scheme-black',cta_heading:'Make family time a puzzle',cta_text:'Pick a game and add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your game'},[
   ['Which games can I choose?','The CS block puzzle and the GB quick-fight puzzle.'],
   ['What age is it for?','The manufacturer lists children aged 4 to 6.'],
   ['What is it made of?','Natural wood with smooth edges.'],
   ['What is in the box?','A wooden puzzle set and an instruction manual.']],L.POL),
  L.related()]});
