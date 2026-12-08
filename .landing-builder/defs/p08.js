const L=require('../tools/mk');
L.build({handle:'childrens-puzzle-brain',
 badge:'9 pocket-size puzzle designs',
 benefits:[['puzzle','9 puzzle designs to choose from'],['clock','About 50 minutes of play'],['move','Pocket-sized for on-the-go play'],['smile','2-player game, junior difficulty']],
 sections:[
  L.hero({layout:'split',color_scheme:'inverse',eyebrow:'Magic bead logic puzzles',heading:'Small boxes, big thinking: bead puzzles you can carry anywhere',text:'Each set is a compact logic puzzle with colorful pieces, from magic beads to arrows, XO patterns and cylinder bars. Choose the design that matches your puzzler.',cta_label:'Choose your puzzle',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Several open black and white puzzle cases filled with colorful beads, arrows and bar-shaped pieces beside a booklet'},[['9','designs'],['~50 min','play time'],['2','players']]),
  L.it({image_position:'left',media_style:'square',color_scheme:'accent-2',eyebrow:'Nine designs',heading:'Pick a pattern, then work out how every piece fits',text:'Designs include magic beads, arrows, XO shapes, Russian square and rhombus bars, a Tetris-style cube, cylinder bars, a magic ring and a magic bar. Each one is a different way to practice logic.',cta_label:'Choose your puzzle',product_image_index:4,image_alt:'Nine open puzzle cases in a three by three grid, each filled with a different colorful bead or block pattern'},['Color box packaging with English or Russian options','Instruction manual included','Compact, pocket-sized design']),
  L.feat({style:'rows',columns:'2',color_scheme:'background-1',eyebrow:'Thinking time',heading:'Why a pocket puzzle is a good table game'},[
   ['puzzle','Logic and problem solving','Designed to build logical thinking and problem-solving skills through puzzle play.'],
   ['hand','Hands-on play','Promotes hand-eye coordination and sensory development.'],
   ['heart','Play together','The game is set for two players, which invites shared play.'],
   ['shield','Durable plastic','Made of durable, non-toxic plastic, according to the manufacturer.']]),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Puzzle specifications',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Designs and weights'},[
   ['Material','Plastic'],['Packaging','Color box (English or Russian options)'],['Game duration','About 50 minutes'],['Players','2'],['Difficulty','Junior'],['In the box','1 magic bead puzzle set, 1 instruction manual']],
   ['055 Magic beads, 171 g','056 Arrows, 143 g','057 XO pattern, 154 g','058 Russian square bars, 146 g','059 Russian rhombus bar, 157 g','060 Tetris-style cube, 155 g','061 Cylinder bar, 161 g','062 Magic ring, 135 g','063 Magic bar, 183 g']),
  L.faq({faq_scheme:'inverse',faq_heading:'Puzzle questions',cta_scheme:'accent-1',cta_heading:'Find your next brain teaser',cta_text:'Pick one of the nine designs and add it to your cart.',show_price:true,cta_label:'Choose your puzzle'},[
   ['How long does a game take?','The manufacturer lists a game duration of about 50 minutes.'],
   ['How many people can play?','It is listed as a 2-player game.'],
   ['Which designs can I choose?','Nine designs, numbered 055 to 063, from magic beads to a magic bar.'],
   ['Is an instruction manual included?','Yes. The packing list includes 1 instruction manual.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
